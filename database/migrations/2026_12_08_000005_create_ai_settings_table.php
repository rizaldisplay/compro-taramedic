<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('ai_settings', function (Blueprint $table) {
            $table->id();
            $table->boolean('is_enabled')->default(true);
            $table->string('base_url')->default('https://router.ariaseta.com/v1');
            $table->text('api_key')->nullable();
            $table->string('model')->default('deepseek-flash');
            $table->string('assistant_name')->default('Asisten TARAMEDIC');
            $table->text('welcome_message')->nullable();
            $table->text('system_prompt')->nullable();
            $table->decimal('temperature', 3, 2)->default(0.30);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ai_settings');
    }
};
