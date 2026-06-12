<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class MessageController extends Controller
{
    public function index(): Response
    {
        $messages = ContactMessage::latest()->paginate(20)->through(fn ($m) => [
            'id' => $m->id,
            'name' => $m->name,
            'email' => $m->email,
            'subject' => $m->subject,
            'message' => $m->message,
            'is_read' => $m->read_at !== null,
            'created_at' => $m->created_at?->format('M j, Y g:i a'),
        ]);

        return Inertia::render('Admin/Messages/Index', [
            'messages' => $messages,
        ]);
    }

    public function markRead(ContactMessage $message): RedirectResponse
    {
        if ($message->read_at === null) {
            $message->update(['read_at' => now()]);
        }
        return back()->with('success', 'Message marked as read.');
    }

    public function destroy(ContactMessage $message): RedirectResponse
    {
        $message->delete();
        return back()->with('success', 'Message deleted.');
    }
}
