# Gracious Schools — Laravel 13 + Inertia + React

The Gracious Schools website (landing, admissions, facilities, contact) and an
admin dashboard that lets an administrator edit every text field and image on
every page.

## Stack

- **Backend**: Laravel 13 (PHP 8.3+)
- **Database**: MySQL 8 / MariaDB 10.4+ (`gracious_schools`)
- **Frontend**: Inertia.js + React 18 + TypeScript
- **Styling**: Tailwind CSS 3 (theme reused 1:1 from the previous Vite app)
- **Build**: Vite 7 via `laravel-vite-plugin`
- **Auth**: Laravel Breeze (login only — public registration is disabled)

## Project layout

```
app/
  Http/
    Controllers/
      ContactController.php           POST /contact
      PublicPageController.php        GET  /, /admissions, /facilities, /contact
      Admin/
        DashboardController.php       GET  /admin
        PageController.php            GET  /admin/pages, PATCH /admin/pages/{slug}
        MediaController.php           POST /admin/media (upload)
        MessageController.php         GET  /admin/messages
    Middleware/
      HandleInertiaRequests.php       Shares { auth, site, flash } with every page
      IsAdmin.php                     Guards /admin/*
  Models/
    Page.php  PageSection.php  Media.php  ContactMessage.php  User.php
  Services/
    SiteContent.php                   Loads + resolves page sections (image URLs)

database/
  migrations/                         pages, page_sections, media, contact_messages, +is_admin
  seeders/PagesSeeder.php             Ports the original React content into the DB
  seed_assets/                        Initial images (students, classroom, bus, ...)

resources/
  css/app.css                         Tailwind + body styling
  js/
    app.tsx                           Inertia bootstrap
    Components/
      SchoolIcons.tsx                 Inline SVG icon set + LogoMark
      SiteHeader.tsx  SiteFooter.tsx  Public-site chrome
      Admin/
        Field.tsx                     TextField / TextareaField primitives
        ImageField.tsx                Upload-with-preview field
        SectionEditor.tsx             Generic JSON editor (text / image / repeater)
    Layouts/AdminLayout.tsx           Sidebar + flash banner shell
    Pages/
      Public/Landing.tsx
      Public/Admissions.tsx
      Public/Facilities.tsx
      Public/Contact.tsx
      Admin/Dashboard.tsx
      Admin/Pages/Index.tsx
      Admin/Pages/Edit.tsx            Per-section editors driven by SectionEditor
      Admin/Messages/Index.tsx
      Admin/Media/Index.tsx
  views/app.blade.php                 Inertia root template
  
routes/
  web.php                             Public site + global dashboard redirect
  auth.php                            Breeze login routes (register disabled)
  admin.php                           Admin routes
```

## Setup

Requirements:

- PHP 8.3+ with the `pdo_mysql`, `mbstring`, `openssl`, `gd`, `intl`, `zip`, `fileinfo` extensions
- Composer 2
- Node 18+ and npm
- A reachable MySQL 8 / MariaDB 10.4+ server

```bash
# 1. Install dependencies
composer install
npm install

# 2. Configure environment
cp .env.example .env
# edit .env if your DB credentials differ from root@127.0.0.1:3306 (no password)
php artisan key:generate

# 3. Create the database
mysql -u root -e "CREATE DATABASE IF NOT EXISTS gracious_schools CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# 4. Run migrations and seed content
php artisan migrate --seed
php artisan storage:link

# 5. Start dev servers
php artisan serve   # http://127.0.0.1:8000
npm run dev         # Vite HMR on :5173

# Production build
npm run build
```

## Admin credentials

The seeder creates a single admin:

| Field    | Value                                            |
| -------- | ------------------------------------------------ |
| Email    | `admin@gracious.ac.tz`                           |
| Password | `password` (override via `ADMIN_PASSWORD` env)   |

Log in at `/login`. Admins are redirected to `/admin`; non-admins land on the public home.

## Editing content

`/admin/pages` lists the four pages. Each page has a structured editor:

- Plain-text fields (title, subtitle, button labels, etc.) get a text or textarea input
  depending on length / key name.
- Image fields (`background_image`, `side_image`, `image`, etc.) get an upload-with-preview
  widget. Uploads land under `storage/app/public/uploads/...` and are linked into the section
  JSON by path.
- Repeating lists (academic cards, facility cards, upcoming events, computer lab points,
  contact info cards, etc.) get an inline repeater with add / remove / reorder controls.

The "Save changes" button at the bottom of the editor sends a single `PATCH` with all
edited sections.

## Contact form

Submissions go to the `contact_messages` table. The admin dashboard surfaces unread counts;
the full list and per-message read/delete actions are at `/admin/messages`.

## Content model

The DB is page-based:

| Table             | Purpose                                                   |
| ----------------- | --------------------------------------------------------- |
| `pages`           | One row per page (`home`, `admissions`, `facilities`, `contact`) |
| `page_sections`   | One row per section per page, with a JSON `data` column   |
| `media`           | Uploaded image registry (path + alt text)                 |
| `contact_messages`| Inbound contact form submissions                          |
| `users`           | Admin accounts (`is_admin` boolean)                       |
