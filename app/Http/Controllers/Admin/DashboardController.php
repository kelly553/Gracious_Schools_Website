<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Models\Media;
use App\Models\Page;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'pages' => Page::count(),
                'sections' => \App\Models\PageSection::count(),
                'media' => Media::count(),
                'unread_messages' => ContactMessage::whereNull('read_at')->count(),
                'total_messages' => ContactMessage::count(),
            ],
            'recent_messages' => ContactMessage::latest()
                ->limit(5)
                ->get(['id', 'name', 'subject', 'email', 'created_at', 'read_at'])
                ->map(fn ($m) => [
                    'id' => $m->id,
                    'name' => $m->name,
                    'subject' => $m->subject,
                    'email' => $m->email,
                    'created_at' => $m->created_at?->diffForHumans(),
                    'is_read' => $m->read_at !== null,
                ]),
        ]);
    }
}
