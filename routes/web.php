<?php

use App\Http\Controllers\Api\WebsiteController;
use Illuminate\Support\Facades\Route;

Route::prefix('api/website')->group(function () {
    Route::get('/content', [WebsiteController::class, 'content']);
    Route::get('/media/{id}', [WebsiteController::class, 'media'])->whereNumber('id');
    Route::post('/leads', [WebsiteController::class, 'submitLead']);
    Route::post('/visits', [WebsiteController::class, 'recordVisit']);
});

Route::view('/{any?}', 'app')
    ->where('any', '^(?!cms(?:/|$)|api(?:/|$)|livewire(?:/|$)|storage(?:/|$)|up(?:/|$)).*$');
