<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;

class ResourceController extends Controller
{
    /**
     * @return array{model: class-string, rules: array<string, mixed>}
     */
    private function config(string $resource): array
    {
        $config = config("cms.resources.{$resource}");

        abort_if(! $config, 404, "Unknown resource: {$resource}");

        return $config;
    }

    private function hasSort(array $config): bool
    {
        return array_key_exists('sort', $config['rules'] ?? []);
    }

    private function scopeField(array $config): ?string
    {
        return $config['sort_scope'] ?? null;
    }

    private function supportsAudit(string $modelClass): bool
    {
        static $cache = [];

        $table = (new $modelClass)->getTable();

        if (! array_key_exists($table, $cache)) {
            $cache[$table] = Schema::hasColumn($table, 'created_by') && Schema::hasColumn($table, 'updated_by');
        }

        return $cache[$table];
    }

    private function scopeQuery(string $modelClass, ?string $scopeField, mixed $scopeValue)
    {
        $query = $modelClass::query();

        if ($scopeField !== null) {
            $query->where($scopeField, $scopeValue);
        }

        return $query;
    }

    private function normalizeSort(string $modelClass, ?string $scopeField, mixed $scopeValue): void
    {
        $items = $this->scopeQuery($modelClass, $scopeField, $scopeValue)
            ->orderBy('sort')
            ->orderBy('id')
            ->get();

        foreach ($items as $index => $item) {
            if ((int) $item->sort !== $index + 1) {
                $item->timestamps = false;
                $item->sort = $index + 1;
                $item->saveQuietly();
            }
        }
    }

    private function placeItemInSort(string $modelClass, ?string $scopeField, mixed $scopeValue, int $itemId, ?int $desiredSort): void
    {
        $others = $this->scopeQuery($modelClass, $scopeField, $scopeValue)
            ->where('id', '!=', $itemId)
            ->orderBy('sort')
            ->orderBy('id')
            ->get()
            ->all();

        $item = $modelClass::findOrFail($itemId);

        if ($desiredSort === null) {
            $others[] = $item;
        } else {
            $position = max(1, min($desiredSort, count($others) + 1)) - 1;
            array_splice($others, $position, 0, [$item]);
        }

        foreach ($others as $index => $model) {
            if ((int) $model->sort !== $index + 1) {
                $model->timestamps = false;
                $model->sort = $index + 1;
                $model->saveQuietly();
            }
        }
    }

    private function itemLabel($item): string
    {
        foreach (['title', 'name', 'label', 'question', 'eyebrow', 'text', 'value', 'letter', 'section_key'] as $field) {
            $value = $item->{$field} ?? null;

            if (is_string($value) && trim($value) !== '') {
                $text = trim(strip_tags($value));

                return mb_strlen($text) > 80 ? mb_substr($text, 0, 77).'...' : $text;
            }
        }

        return '#'.$item->getKey();
    }

    private function decorateItems($items)
    {
        $collection = collect($items);

        $ids = $collection
            ->flatMap(fn ($item) => [$item->created_by ?? null, $item->updated_by ?? null])
            ->filter()
            ->unique()
            ->values();

        $names = $ids->isEmpty()
            ? collect()
            : User::query()->whereIn('id', $ids)->pluck('name', 'id');

        return $collection->map(function ($item) use ($names) {
            $item->setAttribute('created_by_name', $item->created_by ? ($names[$item->created_by] ?? null) : null);
            $item->setAttribute('updated_by_name', $item->updated_by ? ($names[$item->updated_by] ?? null) : null);

            return $item;
        });
    }

    private function decorateItem($item)
    {
        return $this->decorateItems([$item])->first();
    }

    public function index(string $resource)
    {
        $config = $this->config($resource);
        $model = $config['model'];

        $query = $model::query();

        foreach ($config['order'] ?? ['sort' => 'asc', 'id' => 'asc'] as $column => $direction) {
            $query->orderBy($column, $direction);
        }

        return response()->json($this->decorateItems($query->get()));
    }

    public function show(string $resource, int $id)
    {
        $config = $this->config($resource);
        $model = $config['model'];

        return response()->json($this->decorateItem($model::findOrFail($id)));
    }

    public function store(Request $request, string $resource)
    {
        $config = $this->config($resource);
        $data = $request->validate($config['rules']);
        $model = $config['model'];
        $scopeField = $this->scopeField($config);

        if ($this->hasSort($config)) {
            $scopeValue = $scopeField ? ($data[$scopeField] ?? null) : null;
            $this->normalizeSort($model, $scopeField, $scopeValue);
            $max = $this->scopeQuery($model, $scopeField, $scopeValue)->max('sort');
            $data['sort'] = ((int) $max) + 1;
        }

        $item = new $model($data);

        if ($this->supportsAudit($model)) {
            $userId = $request->user()?->id;
            $item->created_by = $userId;
            $item->updated_by = $userId;
        }

        $item->save();

        AuditLog::record(
            'create',
            $resource,
            $item->getKey(),
            'Menambah '.AuditLog::labelFor($resource).': "'.$this->itemLabel($item).'"'
        );

        return response()->json($this->decorateItem($item), 201);
    }

    public function update(Request $request, string $resource, int $id)
    {
        $config = $this->config($resource);
        $data = $request->validate($config['rules']);
        $model = $config['model'];
        $item = $model::findOrFail($id);
        $scopeField = $this->scopeField($config);
        $oldScope = $scopeField ? $item->{$scopeField} : null;
        $requestedSort = null;

        if ($this->hasSort($config)) {
            $requestedSort = isset($data['sort']) && $data['sort'] !== null
                ? (int) $data['sort']
                : (int) $item->sort;
            unset($data['sort']);
        }

        $item->fill($data);

        if ($this->hasSort($config)) {
            $item->sort = $requestedSort;
        }

        if ($this->supportsAudit($model) && $request->user()) {
            $item->updated_by = $request->user()->id;
        }

        $item->save();

        if ($this->hasSort($config)) {
            $newScope = $scopeField ? ($data[$scopeField] ?? $oldScope) : null;
            $scopeChanged = $scopeField !== null && (string) $oldScope !== (string) $newScope;

            $this->placeItemInSort($model, $scopeField, $newScope, $item->getKey(), $scopeChanged ? null : $requestedSort);

            if ($scopeChanged) {
                $this->normalizeSort($model, $scopeField, $oldScope);
            }
        }

        $item->refresh();

        AuditLog::record(
            'update',
            $resource,
            $item->getKey(),
            'Mengubah '.AuditLog::labelFor($resource).': "'.$this->itemLabel($item).'"'
        );

        return response()->json($this->decorateItem($item));
    }

    public function destroy(string $resource, int $id)
    {
        $config = $this->config($resource);
        $model = $config['model'];
        $item = $model::findOrFail($id);
        $label = $this->itemLabel($item);
        $scopeField = $this->scopeField($config);
        $scopeValue = $scopeField ? $item->{$scopeField} : null;
        $hasSort = $this->hasSort($config);

        $item->delete();

        if ($hasSort) {
            $this->normalizeSort($model, $scopeField, $scopeValue);
        }

        AuditLog::record(
            'delete',
            $resource,
            $id,
            'Menghapus '.AuditLog::labelFor($resource).': "'.$label.'"'
        );

        return response()->json(['ok' => true]);
    }

    public function toggleActive(Request $request, string $resource, int $id)
    {
        $config = $this->config($resource);
        $data = $request->validate([
            'is_active' => 'required|boolean',
        ]);
        $model = $config['model'];

        $item = $model::findOrFail($id);
        $item->is_active = $data['is_active'];

        if ($this->supportsAudit($model) && $request->user()) {
            $item->updated_by = $request->user()->id;
        }

        $item->save();

        AuditLog::record(
            'update',
            $resource,
            $item->getKey(),
            ($data['is_active'] ? 'Mengaktifkan ' : 'Menonaktifkan ').AuditLog::labelFor($resource).': "'.$this->itemLabel($item).'"'
        );

        return response()->json($this->decorateItem($item));
    }

    public function reorder(Request $request, string $resource)
    {
        $config = $this->config($resource);
        $model = $config['model'];
        $ids = $request->validate([
            'ids' => 'required|array',
            'ids.*' => 'integer',
        ])['ids'];

        $items = $model::query()->whereIn('id', $ids)->get()->keyBy('id');
        $scopeField = $this->scopeField($config);
        $scopes = [];

        foreach ($ids as $position => $id) {
            if (! isset($items[$id])) {
                continue;
            }

            $item = $items[$id];

            if ($scopeField !== null) {
                $scopes[(string) $item->{$scopeField}] = $item->{$scopeField};
            }

            $item->timestamps = false;
            $item->sort = $position + 1;
            $item->saveQuietly();
        }

        foreach ($scopes as $scopeValue) {
            $this->normalizeSort($model, $scopeField, $scopeValue);
        }

        AuditLog::record('update', $resource, null, 'Mengubah urutan '.AuditLog::labelFor($resource));

        return response()->json(['ok' => true]);
    }
}
