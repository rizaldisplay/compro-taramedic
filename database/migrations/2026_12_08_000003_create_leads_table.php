<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('leads', function (Blueprint $table) {
            $table->id();
            $table->string('type', 30)->index(); // consultation, demo
            $table->string('name');
            $table->string('clinic');
            $table->string('position')->nullable();
            $table->string('email');
            $table->string('whatsapp', 40)->nullable();
            $table->string('clinic_type', 100)->nullable();
            $table->string('branches', 50)->nullable();
            $table->string('status', 30)->default('new')->index(); // new, contacted, scheduled, closed
            $table->json('details')->nullable();
            $table->text('notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('leads');
    }
};
