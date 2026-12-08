<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class AiDocument extends Model
{
    protected $fillable = [
        'title',
        'file_path',
        'file_name',
        'file_size',
        'is_active',
        'extracted_text',
        'extracted_at',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'file_size' => 'integer',
        'extracted_at' => 'datetime',
    ];
}
