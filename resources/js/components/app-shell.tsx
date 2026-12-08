import { SidebarProvider } from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
import { usePage } from '@inertiajs/react';
import type { PropsWithChildren } from 'react';

type AppShellProps = PropsWithChildren<{
    variant?: 'header' | 'sidebar';
    className?: string;
}>;

export function AppShell({ children, variant = 'header', className }: AppShellProps) {
    const { sidebarOpen } = usePage<{ sidebarOpen?: boolean }>().props;

    if (variant === 'sidebar') {
        return (
            <SidebarProvider defaultOpen={sidebarOpen ?? true} className={className}>
                {children}
            </SidebarProvider>
        );
    }

    return <div className={cn('flex min-h-screen w-full flex-col', className)}>{children}</div>;
}

export default AppShell;
