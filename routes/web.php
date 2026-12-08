<?php

use App\Http\Controllers\Api\AiChatController;
use App\Http\Controllers\Api\WebsiteController;
use Illuminate\Support\Facades\Route;

Route::prefix('api/website')->group(function () {
    Route::get('/content', [WebsiteController::class, 'content']);
    Route::get('/media/{id}', [WebsiteController::class, 'media'])->whereNumber('id');
    Route::post('/leads', [WebsiteController::class, 'submitLead']);
    Route::post('/visits', [WebsiteController::class, 'recordVisit']);
    Route::get('/ai/config', [AiChatController::class, 'config']);
    Route::post('/ai/chat', [AiChatController::class, 'chat']);
});

Route::view('/{any?}', 'app')
    ->where('any', '^(?!cms(?:/|$)|api(?:/|$)|livewire(?:/|$)|storage(?:/|$)|up(?:/|$)).*$');
