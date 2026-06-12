<?php

namespace App\Http\Controllers;

use App\Services\SiteContent;
use Inertia\Inertia;
use Inertia\Response;

class PublicPageController extends Controller
{
    public function __construct(private readonly SiteContent $site)
    {
    }

    public function landing(): Response
    {
        return Inertia::render('Public/Landing', [
            'content' => $this->site->pageContent('home'),
        ]);
    }

    public function admissions(): Response
    {
        return Inertia::render('Public/Admissions', [
            'content' => $this->site->pageContent('admissions'),
        ]);
    }

    public function facilities(): Response
    {
        return Inertia::render('Public/Facilities', [
            'content' => $this->site->pageContent('facilities'),
        ]);
    }

    public function contact(): Response
    {
        return Inertia::render('Public/Contact', [
            'content' => $this->site->pageContent('contact'),
        ]);
    }
}
