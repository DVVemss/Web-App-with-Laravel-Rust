import { Link, usePage } from '@inertiajs/react';

const navigation = [
    {
        label: 'Dashboard',
        href: '/dashboard',
        icon: 'grid',
    },
    {
        label: 'Users',
        href: '/users',
        icon: 'users',
    },
    {
        label: 'Reports',
        href: '/reports',
        icon: 'chart',
    },
    {
        label: 'Settings',
        href: '/settings',
        icon: 'settings',
    },
];

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

function MenuIcon({ name }: { name: string }) {
    const paths: Record<string, string> = {
        grid: 'M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z',
        users: 'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M20 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75',
        chart: 'M3 3v18h18 M18 17V9 M13 17V5 M8 17v-3',
        settings: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06-1.5 2.6-.08-.03a1.65 1.65 0 0 0-1.75.33l-.06.06h-3l-.02-.08a1.65 1.65 0 0 0-1.32-1.32l-.08-.02-1.5-2.6.06-.06A1.65 1.65 0 0 0 10.9 14l-.08-.02v-3l.08-.02a1.65 1.65 0 0 0 1.32-1.32l.02-.08h3l.06.06a1.65 1.65 0 0 0 1.75.33l.08-.03 1.5 2.6-.06.06A1.65 1.65 0 0 0 19.4 15z',
    };

    return (
        <svg
            className="size-5 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d={paths[name]} />
        </svg>
    );
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
    const { url } = usePage();
    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <button
                    type="button"
                    aria-label="Close sidebar overlay"
                    onClick={onClose}
                    className="fixed inset-0 z-30 bg-slate-950/40 backdrop-blur-sm lg:hidden"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white text-slate-900 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 lg:translate-x-0 ${
                    isOpen ? 'translate-x-0' : '-translate-x-full'
                } transition-transform`}
                aria-label="Main navigation"
            >
                {/* Brand */}
                <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 px-6 dark:border-slate-800">
                    <div className="flex items-center gap-3">
                        <div className="flex size-9 items-center justify-center rounded-xl bg-blue-600 font-bold text-white">
                            L
                        </div>

                        <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                            Laravel Admin
                        </span>
                    </div>

                    {/* Mobile Close Button */}
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close sidebar"
                        className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 lg:hidden"
                    >
                        <svg
                            className="size-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="m18 6-12 12 M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-1 overflow-y-auto p-4">
                    <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                        Main Menu
                    </p>

                    {navigation.map((item) => {
                        const active =
                            url === item.href || url.startsWith(`${item.href}/`);

                        return (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={onClose}
                            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                                active
                                    ? 'bg-blue-50 font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400'
                                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200'
                            }`}
                        >
                            <MenuIcon name={item.icon} />
                            {item.label}
                        </Link>
                        );
                    })}
                </nav>

                {/* User Profile */}
                <div className="shrink-0 border-t border-slate-200 p-4 dark:border-slate-800">
                    <div className="flex items-center gap-3 rounded-lg p-2">
                        <div className="flex size-10 items-center justify-center rounded-full bg-slate-200 font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
                            AD
                        </div>

                        <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                                Administrator
                            </p>
                            <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                                admin@example.com
                            </p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}
