<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('page_sections', function (Blueprint $t) {
            $t->id();
            $t->string('page');
            $t->string('section_key');
            $t->integer('sort')->default(0);
            $t->boolean('is_active')->default(true);
            $t->timestamps();

            $t->unique(['page', 'section_key']);
        });

        $now = now();

        foreach (config('sections.sections', []) as $page => $defs) {
            foreach ($defs as $index => $def) {
                DB::table('page_sections')->insertOrIgnore([
                    'page' => $page,
                    'section_key' => $def['key'],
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
        Schema::dropIfExists('page_sections');
    }
};
