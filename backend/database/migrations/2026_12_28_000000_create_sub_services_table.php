<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('sub_services', function (Blueprint $t) {
            $t->id();
            $t->unsignedBigInteger('service_id')->index();
            $t->string('title');
            $t->text('summary')->nullable();
            $t->text('description')->nullable();
            $t->string('image_path')->nullable();
            $t->integer('sort')->default(0);
            $t->boolean('is_active')->default(true);
            $t->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('sub_services');
    }
};
