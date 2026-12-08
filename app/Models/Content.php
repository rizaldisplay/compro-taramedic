<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Content extends Model
{
    protected $fillable = [
        'kind',
        'slug',
        'locale',
        'title',
        'excerpt',
        'body',
        'status',
        'approved',
        'verification',
        'sort_order',
        'metadata',
    ];

    protected $casts = [
        'approved' => 'boolean',
        'sort_order' => 'integer',
        'metadata' => 'array',
    ];

    public function scopePublished($query)
    {
        return $query->where('status', 'published');
    }
}
