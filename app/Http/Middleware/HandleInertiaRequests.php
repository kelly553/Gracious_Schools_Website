<?php

namespace App\Http\Middleware;

use App\Models\Media;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that is loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determine the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $user = $request->user();

        return [
            ...parent::share($request),
            'auth' => [
                'user' => $user
                    ? [
                        'id' => $user->id,
                        'name' => $user->name,
                        'email' => $user->email,
                        'is_admin' => (bool) $user->is_admin,
                    ]
                    : null,
            ],
            'site' => fn () => [
                'brand' => config('app.name', 'Gracious Schools'),
                'logoUrl' => $this->logoUrl(),
                'nav' => config('navigation.public_links'),
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
        ];
    }

    private function logoUrl(): string
    {
        $logo = Media::where('path', 'seed/logo.png')->first();
        if ($logo) {
            return Storage::disk($logo->disk)->url($logo->path);
        }
        return Storage::disk('public')->url('seed/logo.png');
    }
}
