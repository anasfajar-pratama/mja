<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            AdminUserSeeder::class,
            MediaImportSeeder::class,
            SiteContentSeeder::class,
            SpeakUpSeeder::class,
            SubServiceSeeder::class,
        ]);
    }
}
