<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Media;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class MediaController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Media/Index', [
            'media' => Media::latest()->get()->map(fn ($m) => $this->serialize($m)),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'file' => ['required', 'file', 'image', 'max:8192'],
            'alt_text' => ['nullable', 'string', 'max:255'],
        ]);

        $file = $request->file('file');
        $name = Str::random(8) . '-' . $file->getClientOriginalName();
        $path = $file->storeAs('uploads', $name, 'public');

        $media = Media::create([
            'disk' => 'public',
            'path' => $path,
            'original_name' => $file->getClientOriginalName(),
            'mime' => $file->getMimeType() ?? 'application/octet-stream',
            'size' => $file->getSize() ?: 0,
            'alt_text' => $request->input('alt_text'),
        ]);

        return response()->json($this->serialize($media));
    }

    public function destroy(Media $medium): RedirectResponse
    {
        Storage::disk($medium->disk)->delete($medium->path);
        $medium->delete();
        return back()->with('success', 'Image removed.');
    }

    private function serialize(Media $m): array
    {
        return [
            'id' => $m->id,
            'path' => $m->path,
            'url' => Storage::disk($m->disk)->url($m->path),
            'original_name' => $m->original_name,
            'mime' => $m->mime,
            'size' => $m->size,
            'alt_text' => $m->alt_text,
            'created_at' => $m->created_at?->diffForHumans(),
        ];
    }
}
