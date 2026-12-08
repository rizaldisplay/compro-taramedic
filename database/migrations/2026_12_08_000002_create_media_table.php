<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('media', function (Blueprint $table) {
            $table->id();
            $table->string('kind', 40)->default('media')->index(); // screenshot, media
            $table->string('title');
            $table->string('file_path');
            $table->string('mime_type', 100)->nullable();
            $table->boolean('approved')->default(false)->index();
            $table->boolean('sanitized')->default(false)->index();
            $table->integer('sort_order')->default(0);
            $table->json('metadata')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('media');
    }
};
