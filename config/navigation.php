<?php

return [
    /*
    |--------------------------------------------------------------------------
    | Public site nav links
    |--------------------------------------------------------------------------
    |
    | Shared via Inertia on every public request. The header and mobile menu
    | render directly from this array.
    |
    */

    'public_links' => [
        ['label' => 'Home', 'to' => '/'],
        ['label' => 'About', 'to' => '/#about'],
        ['label' => 'Facilities', 'to' => '/facilities'],
        ['label' => 'Join our school', 'to' => '/admissions'],
        ['label' => 'Contact', 'to' => '/contact'],
    ],
];
