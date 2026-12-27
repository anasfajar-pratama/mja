<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PageSection extends Model
{
    protected $fillable = ['page', 'section_key', 'sort', 'is_active'];

    protected $casts = [
        'sort' => 'integer',
        'is_active' => 'boolean',
    ];

    public static function ensureDefaults(): void
    {
        foreach (config('sections.sections', []) as $page => $defs) {
            $existing = static::where('page', $page)->pluck('section_key')->all();
            $maxSort = (int) static::where('page', $page)->max('sort');

            foreach ($defs as $def) {
                if (! in_array($def['key'], $existing, true)) {
                    static::firstOrCreate(
                        ['page' => $page, 'section_key' => $def['key']],
                        ['sort' => ++$maxSort, 'is_active' => true],
                    );
                }
            }
        }
    }

    /**
     * @return array<string, array<int, string>>
     */
    public static function activeMap(): array
    {
        $map = [];

        foreach (array_keys(config('sections.sections', [])) as $page) {
            $rows = static::where('page', $page)->orderBy('sort')->orderBy('id')->get();
            $defaults = collect(config("sections.sections.{$page}", []))->pluck('key')->values()->all();

            $map[$page] = $rows->isEmpty()
                ? $defaults
                : $rows->where('is_active', true)->pluck('section_key')->values()->all();
        }

        return $map;
    }
}
