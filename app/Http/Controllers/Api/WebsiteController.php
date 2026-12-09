<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Content;
use App\Models\Lead;
use App\Models\Media;
use App\Models\Visit;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Symfony\Component\HttpFoundation\StreamedResponse;

class WebsiteController extends Controller
{
    public function content(Request $request): JsonResponse
    {
        $locale = in_array($request->query('locale'), ['id', 'en'], true)
            ? $request->query('locale')
            : 'id';

        $rows = Content::query()
            ->where('status', 'published')
            ->where(function ($query) {
                $query->whereNotIn('kind', ['product', 'submodule'])
                    ->orWhere('approved', true);
            })
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        $grouped = $rows->groupBy(fn (Content $item) => "{$item->kind}:{$item->slug}");

        $items = $grouped->map(function ($group) use ($locale) {
            $preferred = $group->firstWhere('locale', $locale);
            $fallback = $preferred ?? $group->firstWhere('locale', 'id') ?? $group->first();

            if (! $fallback) {
                return null;
            }

            return [
                'id' => $fallback->id,
                'kind' => $fallback->kind,
                'slug' => $fallback->slug,
                'locale' => $fallback->locale,
                'fallbackLocale' => ($locale === 'en' && ! $preferred && $fallback->locale === 'id') ? 'id' : null,
                'title' => $fallback->title,
                'excerpt' => $fallback->excerpt,
                'body' => $fallback->body,
                'status' => $fallback->status,
                'approved' => (bool) $fallback->approved,
                'verification' => $fallback->verification,
                'sortOrder' => $fallback->sort_order,
                'metadata' => $fallback->metadata ?? [],
                'createdAt' => $fallback->created_at?->toIso8601String(),
                'updatedAt' => $fallback->updated_at?->toIso8601String(),
            ];
        })->filter()->values();

        return response()->json($items);
    }

    public function media(int $id): StreamedResponse|JsonResponse
    {
        $media = Media::query()->where('approved', true)->find($id);
        if (! $media || ! Storage::disk('public')->exists($media->file_path)) {
            return response()->json(['message' => 'Media not found'], 404);
        }

        return Storage::disk('public')->response($media->file_path);
    }

    public function submitLead(Request $request): JsonResponse
    {
        if ($request->filled('website')) {
            return response()->json([
                'status' => 'new',
                'message' => 'Lead recorded successfully',
            ], 201);
        }

        $validated = $request->validate([
            'type' => ['required', 'in:consultation,demo'],
            'name' => ['required', 'string', 'min:2', 'max:255'],
            'clinic' => ['required', 'string', 'min:2', 'max:255'],
            'position' => ['nullable', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],
            'whatsapp' => ['nullable', 'string', 'max:40'],
            'clinicType' => ['nullable', 'string', 'max:100'],
            'branches' => ['nullable', 'integer', 'min:0', 'max:100000'],
            'needs' => ['nullable', 'array'],
            'message' => ['nullable', 'string', 'max:5000'],
            'details' => ['nullable', 'array'],
        ]);

        $details = $validated['details'] ?? [];
        if (! empty($validated['needs'])) {
            $details['needs'] = $validated['needs'];
        }
        if (! empty($validated['message'])) {
            $details['message'] = $validated['message'];
        }

        $lead = Lead::create([
            'type' => $validated['type'],
            'name' => $validated['name'],
            'clinic' => $validated['clinic'],
            'position' => $validated['position'] ?? null,
            'email' => $validated['email'],
            'whatsapp' => $validated['whatsapp'] ?? null,
            'clinic_type' => $validated['clinicType'] ?? null,
            'branches' => isset($validated['branches']) ? (string) $validated['branches'] : null,
            'status' => 'new',
            'details' => $details,
        ]);

        return response()->json([
            'id' => $lead->id,
            'status' => $lead->status,
            'message' => 'Lead recorded successfully',
        ], 201);
    }

    public function recordVisit(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'path' => ['required', 'string', 'max:300'],
        ]);

        Visit::create([
            'path' => $validated['path'],
            'ip_address' => $request->ip(),
            'user_agent' => substr((string) $request->userAgent(), 0, 500),
            'created_at' => now(),
        ]);

        return response()->json(['ok' => true], 201);
    }
}
