<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    private array $tables = [
        'hero_slides', 'features', 'services', 'sub_services', 'partners',
        'gallery_categories', 'gallery_images', 'legalities', 'company_values',
        'mission_items', 'faqs', 'testimonials', 'contact_lines', 'footer_links',
        'industries', 'impact_stats', 'approach_items', 'insight_cards', 'speakup_sections',
    ];

    public function up(): void
    {
        foreach ($this->tables as $table) {
            if (! Schema::hasTable($table)) {
                continue;
            }

            Schema::table($table, function (Blueprint $t) use ($table) {
                if (! Schema::hasColumn($table, 'created_by')) {
                    $t->unsignedBigInteger('created_by')->nullable();
                }
                if (! Schema::hasColumn($table, 'updated_by')) {
                    $t->unsignedBigInteger('updated_by')->nullable();
                }
            });
        }
    }

    public function down(): void
    {
        foreach ($this->tables as $table) {
            if (! Schema::hasTable($table)) {
                continue;
            }

            Schema::table($table, function (Blueprint $t) use ($table) {
                if (Schema::hasColumn($table, 'created_by')) {
                    $t->dropColumn('created_by');
                }
                if (Schema::hasColumn($table, 'updated_by')) {
                    $t->dropColumn('updated_by');
                }
            });
        }
    }
};
