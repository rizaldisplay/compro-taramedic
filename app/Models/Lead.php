<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Lead extends Model
{
    protected $fillable = [
        'type',
        'name',
        'clinic',
        'position',
        'email',
        'whatsapp',
        'clinic_type',
        'branches',
        'status',
        'details',
        'notes',
    ];

    protected $casts = [
        'details' => 'array',
    ];
}
