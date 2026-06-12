import type { NavLink, SharedSite } from './siteContent';

export type { NavLink, SharedSite };

export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at?: string;
    is_admin?: boolean;
}

export type Flash = {
    success?: string | null;
    error?: string | null;
};

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User | null;
    };
    site: SharedSite;
    flash: Flash;
};
