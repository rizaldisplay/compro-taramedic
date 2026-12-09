<?php

use App\Http\Controllers\Api\AiChatController;
use App\Http\Controllers\Api\WebsiteController;
use Illuminate\Support\Facades\Route;

Route::prefix('api/website')->group(function () {
    Route::get('/content', [WebsiteController::class, 'content']);
    Route::get('/media/{id}', [WebsiteController::class, 'media'])->whereNumber('id');
    Route::post('/leads', [WebsiteController::class, 'submitLead'])->middleware('throttle:5,1');
    Route::post('/visits', [WebsiteController::class, 'recordVisit'])->middleware('throttle:60,1');
    Route::get('/ai/config', [AiChatController::class, 'config']);
    Route::post('/ai/chat', [AiChatController::class, 'chat'])->middleware('throttle:15,1');
});

Route::view('/{any?}', 'app')
    ->where('any', '^(?!cms(?:/|$)|api(?:/|$)|livewire(?:/|$)|storage(?:/|$)|up(?:/|$)).*$');
