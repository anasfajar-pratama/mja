<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('industries', function (Blueprint $t) {
            $t->id();
            $t->string('name');
            $t->text('description')->nullable();
            $t->string('icon')->nullable();
            $t->integer('sort')->default(0);
            $t->boolean('is_active')->default(true);
            $t->timestamps();
        });

        Schema::create('impact_stats', function (Blueprint $t) {
            $t->id();
            $t->string('value');
            $t->string('label');
            $t->integer('sort')->default(0);
            $t->boolean('is_active')->default(true);
            $t->timestamps();
        });

        Schema::create('approach_items', function (Blueprint $t) {
            $t->id();
            $t->string('icon')->nullable();
            $t->string('title');
            $t->text('text')->nullable();
            $t->string('image_path')->nullable();
            $t->integer('sort')->default(0);
            $t->boolean('is_active')->default(true);
            $t->timestamps();
        });

        Schema::create('insight_cards', function (Blueprint $t) {
            $t->id();
            $t->string('title');
            $t->text('text')->nullable();
            $t->string('image_path')->nullable();
            $t->string('cta_label')->nullable();
            $t->string('cta_href')->nullable();
            $t->integer('sort')->default(0);
            $t->boolean('is_active')->default(true);
            $t->timestamps();
        });
    }

    public function down(): void
    {
        foreach ([
            'insight_cards', 'approach_items', 'impact_stats', 'industries',
        ] as $table) {
            Schema::dropIfExists($table);
        }
    }
};
