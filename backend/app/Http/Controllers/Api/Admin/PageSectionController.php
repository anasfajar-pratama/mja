<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\PageSection;
use Illuminate\Http\Request;

class PageSectionController extends Controller
{
    public function index()
    {
        PageSection::ensureDefaults();

        $stored = PageSection::all()->keyBy(fn ($s) => $s->page.'.'.$s->section_key);
        $pages = [];

        foreach (config('sections.pages', []) as $pageKey => $pageMeta) {
            $rows = [];

            foreach (config("sections.sections.{$pageKey}", []) as $def) {
                $row = $stored->get($pageKey.'.'.$def['key']);

                if (! $row) {
                    continue;
                }

                $rows[] = [
                    'id' => $row->id,
                    'key' => $def['key'],
                    'label' => $def['label'],
                    'description' => $def['description'] ?? '',
                    'sort' => $row->sort,
                    'is_active' => $row->is_active,
                ];
            }

            usort($rows, fn ($a, $b) => $a['sort'] <=> $b['sort']);

            $pages[] = [
                'key' => $pageKey,
                'label' => $pageMeta['label'] ?? $pageKey,
                'description' => $pageMeta['description'] ?? '',
                'sections' => $rows,
            ];
        }

        return response()->json(['pages' => $pages]);
    }

    public function updateActive(Request $request, int $id)
    {
        $data = $request->validate([
            'is_active' => 'required|boolean',
        ]);

        $section = PageSection::findOrFail($id);
        $section->update(['is_active' => $data['is_active']]);

        AuditLog::record(
            'update',
            'page-sections',
            $section->id,
            ($data['is_active'] ? 'Menampilkan' : 'Menyembunyikan').' section "'.$section->section_key.'" (halaman '.$section->page.')'
        );

        return response()->json($section);
    }

    public function reorder(Request $request)
    {
        $data = $request->validate([
            'page' => 'required|string',
            'keys' => 'required|array|min:1',
            'keys.*' => 'string',
        ]);

        abort_unless(is_array(config("sections.sections.{$data['page']}")), 422, 'Halaman tidak dikenal.');

        foreach ($data['keys'] as $position => $key) {
            PageSection::where('page', $data['page'])
                ->where('section_key', $key)
                ->update(['sort' => $position + 1]);
        }

        AuditLog::record('update', 'page-sections', null, 'Mengubah urutan section halaman '.$data['page']);

        return response()->json(['ok' => true]);
    }
}
