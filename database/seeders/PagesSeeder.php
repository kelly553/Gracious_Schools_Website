<?php

namespace Database\Seeders;

use App\Models\Media;
use App\Models\Page;
use App\Models\PageSection;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;

class PagesSeeder extends Seeder
{
    public function run(): void
    {
        $this->seedAdminUser();
        $imagePaths = $this->seedMedia();
        $this->seedPages($imagePaths);
    }

    private function seedAdminUser(): void
    {
        $email = env('ADMIN_EMAIL', 'admin@gracious.ac.tz');
        $password = env('ADMIN_PASSWORD', 'password');

        $admin = User::updateOrCreate(
            ['email' => $email],
            [
                'name' => 'Administrator',
                'password' => Hash::make($password),
                'is_admin' => true,
                'email_verified_at' => now(),
            ]
        );

        $this->command->info("Admin user ready: {$admin->email} (password from ADMIN_PASSWORD env or 'password')");
    }

    /**
     * Copy legacy images from _legacy/public into storage/app/public/seed
     * and register a media row for each one.
     *
     * @return array<string, string>  Map from logical name → storage path (e.g. 'seed/students.png')
     */
    private function seedMedia(): array
    {
        $legacyDir = base_path('database/seed_assets');
        $disk = Storage::disk('public');

        // Logical name => filename inside legacy folder
        $files = [
            'students' => 'students.png',
            'student' => 'student.png',
            'classroom' => 'classroom.jpg',
            'bus' => 'bus.png',
            'sport' => 'sport.png',
            'learning' => 'learning.png',
            'grounds' => 'grounds.png',
            'map' => 'map.png',
            'logo' => 'logo.png',
            'school_image' => 'school-image.png',
            'ground' => 'ground.jpg',
        ];

        $paths = [];

        foreach ($files as $key => $filename) {
            $source = $legacyDir . DIRECTORY_SEPARATOR . $filename;
            if (! File::exists($source)) {
                continue;
            }
            $storagePath = 'seed/' . $filename;
            if (! $disk->exists($storagePath)) {
                $disk->put($storagePath, File::get($source));
            }
            Media::firstOrCreate(
                ['path' => $storagePath],
                [
                    'disk' => 'public',
                    'original_name' => $filename,
                    'mime' => $this->mimeFor($filename),
                    'size' => File::size($source),
                    'alt_text' => ucwords(str_replace(['_', '-'], ' ', $key)),
                ]
            );
            $paths[$key] = $storagePath;
        }

        // Also publish application-form.txt to public/ so the admissions download link works
        $form = $legacyDir . DIRECTORY_SEPARATOR . 'application-form.txt';
        if (File::exists($form)) {
            File::copy($form, public_path('application-form.txt'), true);
        }

        return $paths;
    }

    private function mimeFor(string $filename): string
    {
        return match (strtolower(pathinfo($filename, PATHINFO_EXTENSION))) {
            'png' => 'image/png',
            'jpg', 'jpeg' => 'image/jpeg',
            'svg' => 'image/svg+xml',
            'webp' => 'image/webp',
            'gif' => 'image/gif',
            default => 'application/octet-stream',
        };
    }

    /**
     * @param array<string, string> $img
     */
    private function seedPages(array $img): void
    {
        $this->seedHome($img);
        $this->seedAdmissions($img);
        $this->seedFacilities($img);
        $this->seedContact($img);
    }

    private function upsertSection(Page $page, string $key, int $order, array $data): void
    {
        PageSection::updateOrCreate(
            ['page_id' => $page->id, 'section_key' => $key],
            ['sort_order' => $order, 'data' => $data]
        );
    }

    private function seedHome(array $img): void
    {
        $page = Page::updateOrCreate(
            ['slug' => 'home'],
            [
                'title' => 'Home',
                'meta_description' => 'Gracious Schools — a warm English medium pre and primary school in Mshangano, Songea.',
                'is_published' => true,
            ]
        );

        $this->upsertSection($page, 'hero', 0, [
            'eyebrow' => 'English Medium · Pre & Primary · Mshangano, Songea',
            'title' => 'A warm school with highly experienced and caring teachers.',
            'body' => 'We are happy to welcome your family. Our teachers have many years of experience and care deeply about every child. We keep fees fair, and you can pay in small parts over time if that helps you.',
            'primary_cta_label' => 'Join our school',
            'primary_cta_link' => '/admissions',
            'secondary_cta_label' => 'See our school',
            'secondary_cta_link' => '/facilities',
            'badge_text' => '100% pass rate',
            'background_image' => $img['students'] ?? null,
            'side_image' => $img['student'] ?? null,
            'side_image_alt' => 'Gracious Schools students in uniform on the school grounds',
        ]);

        $this->upsertSection($page, 'about', 1, [
            'eyebrow' => 'About us',
            'title' => 'A registered school in a quiet part of Mshangano',
            'body' => 'We are a registered English medium school in a calm area of Mshangano, Songea. That quiet setting helps children listen and learn. Our fees are set so more families can afford them, and you may pay in small amounts over time instead of all at once.',
            'reg_label' => 'Registration number',
            'reg_value' => 'Registered school: EM.17456',
            'location_label' => 'Where we are',
            'location_value' => 'Mshangano, Songea — English medium pre and primary',
            'side_image' => $img['learning'] ?? null,
            'side_image_alt' => 'Student learning in class at Gracious Schools',
            'overlay_text' => 'We care about quality teaching for every child',
        ]);

        $this->upsertSection($page, 'academics', 2, [
            'eyebrow' => 'Helping your child succeed',
            'title' => 'We teach the whole child—not only books',
            'intro' => 'We plan lessons clearly, add fun activities, and talk with you often. We want each child to feel proud, safe, and ready for the next class.',
            'cards' => [
                [
                    'title' => 'Reading, writing & maths',
                    'body' => 'We teach the important basics in a clear, step-by-step way. Your child gets time to ask questions and practice until they feel sure.',
                    'points' => [
                        'Small steps from pre-primary to primary',
                        'We check often how your child is doing so we can help early',
                    ],
                ],
                [
                    'title' => 'Teachers who care',
                    'body' => 'Our teachers know each child by name. They listen, encourage, and work with you when your child needs extra help.',
                    'points' => [
                        'Teachers keep learning new skills',
                        'Extra help in small groups when it helps most',
                    ],
                ],
                [
                    'title' => 'Good habits & values',
                    'body' => 'We help children learn to be kind, honest, and respectful. We celebrate good choices every day at school.',
                    'points' => [
                        'We praise children for trying and for being good friends',
                        "We stay in touch with you about your child's goals",
                    ],
                ],
            ],
        ]);

        $this->upsertSection($page, 'computer_lab', 3, [
            'eyebrow' => 'Computers for every child',
            'title' => 'Our computer lab is getting ready',
            'body' => 'We are setting up a computer lab so all children—not only some—can learn how to use a computer at school. A teacher will always be with them. We start with simple skills and build up step by step.',
            'image' => null,
            'image_url' => 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1000&q=80',
            'image_alt' => 'Room where the computer lab will be',
            'points' => [
                [
                    'title' => 'A new computer lab is on the way',
                    'text' => 'We are getting a computer lab ready at school. Soon every child will have time to learn in the lab.',
                ],
                [
                    'title' => 'Every child will learn computer skills',
                    'text' => 'We want all children to feel comfortable with a computer—not only some. Lessons will fit each age group.',
                ],
                [
                    'title' => 'Safe, simple lessons',
                    'text' => 'Children will learn basics like typing, opening school programs, and staying safe online, with a teacher nearby.',
                ],
            ],
        ]);

        $this->upsertSection($page, 'facilities_preview', 4, [
            'title' => 'Our school spaces',
            'intro' => 'Your child will use bright classrooms, safe buses that arrive on time, and places to play. We keep the school tidy so children feel comfortable every day.',
            'cards' => [
                [
                    'title' => 'Bright classrooms',
                    'desc' => 'Clean rooms with space to sit, listen, work in groups, and focus on the lesson.',
                    'image' => $img['classroom'] ?? null,
                ],
                [
                    'title' => 'Safe school buses',
                    'desc' => 'We have safe school buses that run on time. They pick children up in the morning and drop them home after school.',
                    'image' => $img['bus'] ?? null,
                ],
                [
                    'title' => 'Play & sports',
                    'desc' => 'Places to run, play, and move so children stay active, make friends, and enjoy break time.',
                    'image' => $img['sport'] ?? null,
                ],
            ],
        ]);

        $this->upsertSection($page, 'admissions_cta', 5, [
            'title' => 'Would you like your child to study here?',
            'body' => 'Call or visit us. We can show you around, answer questions about fees and payment plans, and help you apply when you are ready.',
            'phone_label' => 'Call us to enroll',
            'phone_link' => 'tel:+255769119201',
            'cta_label' => 'Admissions page',
            'cta_link' => '/admissions',
        ]);
    }

    private function seedAdmissions(array $img): void
    {
        $page = Page::updateOrCreate(
            ['slug' => 'admissions'],
            [
                'title' => 'Join Our School',
                'meta_description' => 'Apply to join Gracious Schools — open places, fees, and important dates.',
                'is_published' => true,
            ]
        );

        $this->upsertSection($page, 'hero', 0, [
            'title' => 'Join Our School',
            'subtitle' => 'We are happy to welcome new students to Gracious Schools. Our process is simple and we help you every step of the way.',
            'background_image' => $img['students'] ?? null,
        ]);

        $this->upsertSection($page, 'new_places', 1, [
            'title' => 'New places for students',
            'body' => 'We still have room for transfer students in the classes below. Please call us early if you are interested.',
            'open_grades' => ['KG 1 & 2', 'Grade 1', 'Grade 2', 'Grade 3', 'Grade 5'],
        ]);

        $this->upsertSection($page, 'school_fees', 2, [
            'title' => 'School fees',
            'body' => "Our fees are set so that more families can afford them. You do not need to pay everything at once. You can pay in small parts (installments) during the term, as long as you keep to the plan we agree together.",
            'info_box' => 'For the latest fee list and payment dates, please contact the finance office. We will explain every line in simple language.',
        ]);

        $this->upsertSection($page, 'cta_box', 3, [
            'title' => 'Ready to begin?',
            'body' => 'Download the application form, fill it in, and bring it to the school office. If you need help, call us and we will guide you.',
            'button_label' => 'Download application form',
            'application_form_url' => '/application-form.txt',
            'application_form_filename' => 'Gracious-Schools-application-form.txt',
        ]);

        $this->upsertSection($page, 'sidebar', 4, [
            'reg_hours_label' => 'Registration hours',
            'reg_hours_days' => 'Monday to Friday',
            'reg_hours_time' => '8:00 AM – 2:00 PM',
            'events_label' => 'Upcoming events',
            'events' => [
                ['month' => 'OCT', 'day' => '15', 'title' => 'Open house day', 'desc' => 'Visit the school, meet teachers, and ask questions.'],
                ['month' => 'NOV', 'day' => '02', 'title' => 'New term starts', 'desc' => 'First day back for all classes after the break.'],
            ],
            'quote_text' => 'The staff made registration easy for us. Our child felt welcome from day one.',
            'quote_author' => '— A happy parent',
        ]);
    }

    private function seedFacilities(array $img): void
    {
        $page = Page::updateOrCreate(
            ['slug' => 'facilities'],
            [
                'title' => 'Our School Facilities',
                'meta_description' => 'See the Gracious Schools campus — buses, computer room, sports and outdoor spaces.',
                'is_published' => true,
            ]
        );

        $this->upsertSection($page, 'hero', 0, [
            'title' => 'Our School Facilities',
            'subtitle' => 'We have a safe and friendly school where children can learn and grow with everything they need.',
        ]);

        $this->upsertSection($page, 'facility_cards', 1, [
            'cards' => [
                [
                    'title' => 'School Bus',
                    'desc' => 'Safe and reliable bus service to pick up and drop off your child every day.',
                    'image' => $img['bus'] ?? null,
                    'image_url' => null,
                    'alt' => 'Gracious Schools bus picking up students',
                    'button_label' => 'See More →',
                    'button_link' => '/contact',
                ],
                [
                    'title' => 'Computer Room',
                    'desc' => 'A modern room where kids learn how to use computers and technology for the future.',
                    'image' => null,
                    'image_url' => 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80',
                    'alt' => 'Students in a computer room',
                    'button_label' => 'See More →',
                    'button_link' => '/contact',
                ],
                [
                    'title' => 'Our School Campus',
                    'desc' => 'A quiet and beautiful place for children to focus and learn in a natural setting.',
                    'image' => $img['students'] ?? null,
                    'image_url' => null,
                    'alt' => 'Gracious Schools students on campus',
                    'image_class' => 'scale-[1.35] object-[center_42%]',
                    'button_label' => 'See More →',
                    'button_link' => '/contact',
                ],
            ],
        ]);

        $this->upsertSection($page, 'feature_band', 2, [
            'title' => 'A Great Place to Grow',
            'body' => 'Our school is a calm place where children feel safe. We keep the grounds clean, we care for the plants around the school, and we make sure learning spaces are bright and tidy every day.',
            'features' => [
                ['icon' => 'shield', 'label' => 'Safe School'],
                ['icon' => 'laptop', 'label' => 'Modern Tools'],
                ['icon' => 'tree', 'label' => 'Clean & Green'],
                ['icon' => 'basketball', 'label' => 'Fun Sports'],
            ],
            'image' => $img['grounds'] ?? null,
            'image_alt' => 'Gracious Schools grounds and outdoor spaces',
        ]);
    }

    private function seedContact(array $img): void
    {
        $page = Page::updateOrCreate(
            ['slug' => 'contact'],
            [
                'title' => 'Get in Touch',
                'meta_description' => 'Contact Gracious Schools — call, email, or visit us in Mshangano, Songea.',
                'is_published' => true,
            ]
        );

        $this->upsertSection($page, 'hero', 0, [
            'title' => 'Get in Touch',
            'subtitle' => 'We want to hear from you. We are here to answer any questions you have about our classes, joining the school, or campus life.',
        ]);

        $this->upsertSection($page, 'contact_info', 1, [
            'cards' => [
                [
                    'icon' => 'phone',
                    'label' => 'Call us',
                    'line1' => '+255-769-119-201',
                    'line2' => 'Mon – Fri, 8:00 AM – 4:00 PM',
                ],
                [
                    'icon' => 'mail',
                    'label' => 'Email us',
                    'line1' => 'info@gracious.ac.tz',
                    'line2' => 'We respond within 24 hours',
                ],
                [
                    'icon' => 'map_pin',
                    'label' => 'Visit us',
                    'line1' => 'P.O. BOX 835, Songea',
                    'line2' => 'Mshangano, Ruvuma, Tanzania',
                ],
            ],
        ]);

        $this->upsertSection($page, 'map', 2, [
            'image' => $img['map'] ?? null,
            'image_alt' => 'Map of Mshangano, Songea area',
            'maps_url' => 'https://www.google.com/maps/search/?api=1&query=Mshangano%2C+Songea%2C+Ruvuma%2C+Tanzania',
            'link_label' => 'Open in Google Maps',
            'caption_prefix' => 'Map opens to',
            'caption_place' => 'Mshangano, Songea, Tanzania',
        ]);

        $this->upsertSection($page, 'form', 3, [
            'title' => 'How can we help?',
            'body' => 'Fill out this simple form and our team will get back to you shortly.',
            'submit_label' => 'Send message',
            'privacy_text' => 'By clicking send, you agree to our Privacy policy.',
            'success_message' => 'Thank you! We received your message and will reply soon.',
        ]);
    }
}
