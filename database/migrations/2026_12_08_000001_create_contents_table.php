<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('contents', function (Blueprint $table) {
            $table->id();
            $table->string('kind', 50)->index(); // page, solution, product, submodule, article, faq, testimonial, settings
            $table->string('slug', 160)->index();
            $table->string('locale', 10)->default('id')->index();
            $table->string('title');
            $table->text('excerpt')->nullable();
            $table->longText('body')->nullable();
            $table->string('status', 30)->default('draft')->index(); // draft, published
            $table->boolean('approved')->default(false)->index();
            $table->string('verification', 50)->nullable(); // VERIFIED ACTIVE, PARTIAL, etc.
            $table->integer('sort_order')->default(0);
            $table->json('metadata')->nullable();
            $table->timestamps();

            $table->unique(['kind', 'slug', 'locale']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('contents');
    }
};
