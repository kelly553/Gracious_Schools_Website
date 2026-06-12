<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Page;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class PageController extends Controller
{
    public function index(): Response
    {
        $pages = Page::orderBy('id')->get(['id', 'slug', 'title', 'is_published', 'updated_at'])
            ->map(fn ($p) => [
                'id' => $p->id,
                'slug' => $p->slug,
                'title' => $p->title,
                'is_published' => (bool) $p->is_published,
                'updated_at' => $p->updated_at?->diffForHumans(),
                'public_path' => $this->publicPathFor($p->slug),
            ]);

        return Inertia::render('Admin/Pages/Index', [
            'pages' => $pages,
        ]);
    }

    public function edit(Page $page): Response
    {
        $page->load('sections');

        $sections = $page->sections->map(fn ($s) => [
            'id' => $s->id,
            'section_key' => $s->section_key,
            'sort_order' => $s->sort_order,
            'data' => $this->withImageUrls($s->data ?? []),
        ])->values();

        return Inertia::render('Admin/Pages/Edit', [
            'page' => [
                'id' => $page->id,
                'slug' => $page->slug,
                'title' => $page->title,
                'meta_description' => $page->meta_description,
                'is_published' => (bool) $page->is_published,
                'public_path' => $this->publicPathFor($page->slug),
            ],
            'sections' => $sections,
        ]);
    }

    public function update(Request $request, Page $page): RedirectResponse
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:190'],
            'meta_description' => ['nullable', 'string', 'max:500'],
            'is_published' => ['required', 'boolean'],
            'sections' => ['required', 'array'],
            'sections.*.section_key' => ['required', 'string', 'max:64'],
            'sections.*.data' => ['required', 'array'],
        ]);

        $page->update([
            'title' => $validated['title'],
            'meta_description' => $validated['meta_description'] ?? null,
            'is_published' => $validated['is_published'],
        ]);

        foreach ($validated['sections'] as $sectionPayload) {
            $section = $page->sections()
                ->where('section_key', $sectionPayload['section_key'])
                ->first();
            if (! $section) {
                continue;
            }
            $section->update([
                'data' => $this->stripImageUrls($sectionPayload['data']),
            ]);
        }

        return back()->with('success', "Page \"{$page->title}\" saved.");
    }

    private function publicPathFor(string $slug): string
    {
        return match ($slug) {
            'home' => '/',
            default => '/' . $slug,
        };
    }

    /**
     * Walk section data and add `<key>_url` siblings for image-path fields,
     * so the admin form can render previews without having to call Storage::url manually.
     *
     * @param  array<mixed>  $data
     * @return array<mixed>
     */
    private function withImageUrls(array $data): array
    {
        $imageKeys = ['background_image', 'side_image', 'image', 'hero_image'];

        foreach ($data as $key => $value) {
            if (is_array($value)) {
                $data[$key] = $this->withImageUrls($value);
                continue;
            }
            if (in_array($key, $imageKeys, true) && is_string($value) && $value !== '') {
                if (! str_starts_with($value, 'http://') && ! str_starts_with($value, 'https://') && ! str_starts_with($value, '/')) {
                    $data[$key . '_resolved_url'] = Storage::disk('public')->url($value);
                }
            }
        }

        return $data;
    }

    /**
     * Drop the `_resolved_url` helper fields before persisting so the DB
     * only stores the canonical storage paths.
     *
     * @param  array<mixed>  $data
     * @return array<mixed>
     */
    private function stripImageUrls(array $data): array
    {
        foreach ($data as $key => $value) {
            if (is_array($value)) {
                $data[$key] = $this->stripImageUrls($value);
                continue;
            }
            if (is_string($key) && str_ends_with($key, '_resolved_url')) {
                unset($data[$key]);
            }
        }
        return $data;
    }
}
