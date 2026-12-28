<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SubService extends Model
{
    protected $fillable = [
        'service_id', 'title', 'summary', 'description', 'image_path', 'sort', 'is_active',
    ];

    protected $casts = [
        'service_id' => 'integer',
        'sort' => 'integer',
        'is_active' => 'boolean',
    ];

    protected $with = ['service'];

    protected $hidden = ['service'];

    protected $appends = ['service_title'];

    public function service()
    {
        return $this->belongsTo(Service::class);
    }

    public function getServiceTitleAttribute(): ?string
    {
        return $this->service?->title;
    }
}
