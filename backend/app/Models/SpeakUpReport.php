<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SpeakUpReport extends Model
{
    protected $fillable = [
        'reference', 'confidentiality', 'reporter_name', 'reporter_relation',
        'reporter_company', 'reporter_email', 'reporter_phone', 'category',
        'incident_date', 'incident_location', 'involved_parties', 'description',
        'attachment_path', 'status', 'admin_note',
    ];

    protected $casts = [
        'incident_date' => 'date',
    ];
}
