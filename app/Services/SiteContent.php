<?php

namespace App\Services;

use App\Models\Page;
use Illuminate\Support\Facades\Storage;

/**
 * Loads page sections from the database and resolves any image
 * field (paths stored on the `public` disk) into fully-qualified URLs
 * before handing the data off to Inertia / React.
 */
class SiteContent
{
    /**
     * Field names that should be treated as image paths and converted to URLs.
     */
    private const IMAGE_KEYS = [
        'background_image',
        'side_image',
        'image',
        'hero_image',
    ];

    /**
     * Load a page by slug, keyed by section_key, with images resolved to URLs.
     *
     * @return array<string, array<string, mixed>>
     */
    public function pageContent(string $slug): array
    {
        $page = Page::with('sections')->where('slug', $slug)->firstOrFail();

        $sections = [];
        foreach ($page->sections as $section) {
            $sections[$section->section_key] = $this->resolveImages($section->data ?? []);
        }

        return $sections;
    }

    /**
     * Recursively walk a section's data array; any value at one of the
     * known image keys that looks like a stored path gets converted to
     * a public URL.
     *
     * @param  array<mixed>  $data
     * @return array<mixed>
     */
    private function resolveImages(array $data): array
    {
        foreach ($data as $key => $value) {
            if (is_array($value)) {
                $data[$key] = $this->resolveImages($value);
                continue;
            }

            if (in_array($key, self::IMAGE_KEYS, true) && is_string($value) && $value !== '') {
                if (! str_starts_with($value, 'http://') && ! str_starts_with($value, 'https://') && ! str_starts_with($value, '/')) {
                    $data[$key] = Storage::disk('public')->url($value);
                }
            }
        }

        return $data;
    }
}
