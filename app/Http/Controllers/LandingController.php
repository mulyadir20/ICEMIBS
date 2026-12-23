<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class LandingController extends Controller
{
    /**
     * Tampilkan landing page ICEMIBS 2027.
     */
    public function __invoke(): Response
    {
        return Inertia::render('Landing', [
            'conference' => config('icemibs'),
        ]);
    }
}
