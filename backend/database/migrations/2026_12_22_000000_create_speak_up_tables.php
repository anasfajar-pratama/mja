<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('speak_up_sections', function (Blueprint $t) {
            $t->id();
            $t->string('icon')->nullable();
            $t->string('title');
            $t->text('body')->nullable();
            $t->integer('sort')->default(0);
            $t->boolean('is_active')->default(true);
            $t->timestamps();
        });

        Schema::create('speak_up_reports', function (Blueprint $t) {
            $t->id();
            $t->string('reference')->unique();
            $t->string('confidentiality')->default('rahasia');
            $t->string('reporter_name')->nullable();
            $t->string('reporter_relation');
            $t->string('reporter_company')->nullable();
            $t->string('reporter_email')->nullable();
            $t->string('reporter_phone')->nullable();
            $t->string('category');
            $t->date('incident_date')->nullable();
            $t->string('incident_location')->nullable();
            $t->string('involved_parties')->nullable();
            $t->text('description');
            $t->string('attachment_path')->nullable();
            $t->string('status')->default('baru');
            $t->text('admin_note')->nullable();
            $t->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('speak_up_reports');
        Schema::dropIfExists('speak_up_sections');
    }
};
