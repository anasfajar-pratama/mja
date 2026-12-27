<?php

use App\Models\Setting;
use App\Models\SpeakUpSection;
use Database\Seeders\SpeakUpSeeder;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    public function up(): void
    {
        foreach (SpeakUpSeeder::settings() as $key => $value) {
            Setting::firstOrCreate(
                ['setting_key' => $key],
                ['setting_value' => $value, 'setting_group' => 'speakup'],
            );
        }

        if (SpeakUpSection::query()->count() === 0) {
            foreach (SpeakUpSeeder::sections() as $i => $section) {
                SpeakUpSection::create($section + ['sort' => $i + 1, 'is_active' => true]);
            }
        }
    }

    public function down(): void
    {
        Setting::query()->where('setting_key', 'like', 'speakup.%')->delete();
    }
};
