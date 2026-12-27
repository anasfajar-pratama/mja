<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SpeakUpSection extends Model
{
    protected $fillable = ['icon', 'title', 'body', 'sort', 'is_active'];

    protected $casts = [
        'sort' => 'integer',
        'is_active' => 'boolean',
    ];
}
