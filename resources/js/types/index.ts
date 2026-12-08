import type { Config } from 'ziggy-js';
import type { InertiaLinkProps } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';

export interface User { id: number; name: string; email: string; email_verified_at?: string | null; avatar?: string; username?: string }
export interface BreadcrumbItem { title: string; href: string }
export interface NavItem { title: string; href: NonNullable<InertiaLinkProps['href']>; icon?: LucideIcon | null; isActive?: boolean }
export interface SharedData extends Record<string, unknown> { name: string; auth: { user: User }; ziggy: Config & { location: string }; sidebarOpen: boolean }
export type PageProps<T extends Record<string, unknown> = Record<string, unknown>> = T & { auth: { user: User }; ziggy: Config & { location: string } };
