<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $t) {
            if (! Schema::hasColumn('users', 'role')) {
                $t->string('role')->default('admin')->after('password');
            }
            if (! Schema::hasColumn('users', 'avatar_path')) {
                $t->string('avatar_path')->nullable()->after('role');
            }
        });

        $firstId = DB::table('users')->min('id');

        if ($firstId) {
            DB::table('users')->where('id', $firstId)->update(['role' => 'administrator']);
        }
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $t) {
            if (Schema::hasColumn('users', 'avatar_path')) {
                $t->dropColumn('avatar_path');
            }
            if (Schema::hasColumn('users', 'role')) {
                $t->dropColumn('role');
            }
        });
    }
};
