<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class InsightCard extends Model
{
    protected $fillable = [
        'title', 'text', 'image_path', 'cta_label', 'cta_href', 'sort', 'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'sort' => 'integer',
    ];
}
