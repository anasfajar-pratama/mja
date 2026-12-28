<?php

use Database\Seeders\SubServiceSeeder;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('sub_services') || DB::table('sub_services')->count() > 0) {
            return;
        }

        $now = now();

        foreach (SubServiceSeeder::defaults() as $slug => $titles) {
            $serviceId = DB::table('services')->where('slug', $slug)->value('id');

            if (! $serviceId) {
                continue;
            }

            foreach ($titles as $index => $title) {
                DB::table('sub_services')->insert([
                    'service_id' => $serviceId,
                    'title' => $title,
                    'sort' => $index + 1,
                    'is_active' => true,
                    'created_at' => $now,
                    'updated_at' => $now,
                ]);
            }
        }
    }

    public function down(): void
    {
        if (Schema::hasTable('sub_services')) {
            DB::table('sub_services')->truncate();
        }
    }
};
