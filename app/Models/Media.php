<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Media extends Model
{
    protected $table = 'media';

    protected $fillable = [
        'kind',
        'title',
        'file_path',
        'mime_type',
        'approved',
        'sanitized',
        'sort_order',
        'metadata',
    ];

    protected $casts = [
        'approved' => 'boolean',
        'sanitized' => 'boolean',
        'sort_order' => 'integer',
        'metadata' => 'array',
    ];
}
