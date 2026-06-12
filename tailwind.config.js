import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                navy: {
                    DEFAULT: '#0B1B3A',
                    deep: '#061226',
                    muted: '#132847',
                },
                brand: {
                    sky: '#1E9FE8',
                    'sky-bright': '#38BDF8',
                },
                cream: {
                    DEFAULT: '#FCF9F6',
                    soft: '#F4EFE8',
                },
                silver: {
                    DEFAULT: '#94A3B8',
                    light: '#CBD5E1',
                },
            },
            fontFamily: {
                sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
                display: ['"Quicksand"', '"DM Sans"', 'system-ui', 'sans-serif'],
            },
            boxShadow: {
                card: '0 10px 40px -12px rgba(11, 27, 58, 0.12)',
                soft: '0 4px 24px rgba(11, 27, 58, 0.08)',
            },
        },
    },
    plugins: [forms],
};
