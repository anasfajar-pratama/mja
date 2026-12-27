<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ApproachItem extends Model
{
    protected $fillable = [
        'icon', 'title', 'text', 'image_path', 'sort', 'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'sort' => 'integer',
    ];
}
