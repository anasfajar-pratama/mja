<?php

namespace Database\Seeders;

use App\Models\Service;
use App\Models\SubService;
use Illuminate\Database\Seeder;

class SubServiceSeeder extends Seeder
{
    public function run(): void
    {
        SubService::query()->truncate();

        foreach (self::defaults() as $slug => $titles) {
            $service = Service::where('slug', $slug)->first();

            if (! $service) {
                continue;
            }

            foreach ($titles as $index => $title) {
                SubService::create([
                    'service_id' => $service->id,
                    'title' => $title,
                    'sort' => $index + 1,
                    'is_active' => true,
                ]);
            }
        }
    }

    /**
     * @return array<string, array<int, string>>
     */
    public static function defaults(): array
    {
        return [
            'mja-clean' => [
                'Housekeeping',
                'Office Boy',
                'Cleaning Service',
            ],
            'magali-hydro-water-jet' => [
                'Plumbing',
                'Pengecatan',
                'General Cleaning',
                'Deep Cleaning',
                'Facade Cleaning (Roof, Access)',
                'Paving Block',
                'Batu Alam',
                'Barrier Tol',
                'Kolam Renang',
                'Waterproofing',
            ],
        ];
    }
}
