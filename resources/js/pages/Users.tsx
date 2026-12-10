import { useEffect, useMemo, useState } from 'react';
import { Users as UsersIcon, UserCheck, UserX, Search, ChevronLeft, ChevronRight, Plus, X, Pencil, Trash2, AlertTriangle, CheckCircle2, } from 'lucide-react';

import DashboardLayout from '../layouts/DashboardLayout';

type UserRole = 'Administrator' | 'Editor' | 'User';
type UserStatus = 'Active' | 'Inactive';

interface User {
    id: number;
    name: string;
    email: string;
    role: UserRole;
    status: UserStatus;
    joinedAt: string;
    initials: string;
}

const initialUsers: User[] = [
    {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        role: 'Administrator',
        status: 'Active',
        joinedAt: 'Dec 01, 2026',
        initials: 'JD',
    },
    {
        id: 2,
        name: 'Jane Smith',
        email: 'jane@example.com',
        role: 'Editor',
        status: 'Active',
        joinedAt: 'Dec 02, 2026',
        initials: 'JS',
    },
    {
        id: 3,
        name: 'Michael Brown',
        email: 'michael@example.com',
        role: 'User',
        status: 'Inactive',
        joinedAt: 'Dec 03, 2026',
        initials: 'MB',
    },
    {
        id: 4,
        name: 'Sarah Wilson',
        email: 'sarah@example.com',
        role: 'Editor',
        status: 'Active',
        joinedAt: 'Dec 04, 2026',
        initials: 'SW',
    },
    {
        id: 5,
        name: 'David Lee',
        email: 'david@example.com',
        role: 'User',
        status: 'Active',
        joinedAt: 'Dec 05, 2026',
        initials: 'DL',
    },
    {
        id: 6,
        name: 'Emily Davis',
        email: 'emily@example.com',
        role: 'User',
        status: 'Inactive',
        joinedAt: 'Dec 06, 2026',
        initials: 'ED',
    },
    {
        id: 7,
        name: 'Robert Taylor',
        email: 'robert@example.com',
        role: 'Administrator',
        status: 'Active',
        joinedAt: 'Dec 07, 2026',
        initials: 'RT',
    },
    {
        id: 8,
        name: 'Olivia Martin',
        email: 'olivia@example.com',
        role: 'Editor',
        status: 'Active',
        joinedAt: 'Dec 08, 2026',
        initials: 'OM',
    },
    {
        id: 9,
        name: 'James Anderson',
        email: 'james@example.com',
        role: 'User',
        status: 'Inactive',
        joinedAt: 'Dec 08, 2026',
        initials: 'JA',
    },
    {
        id: 10,
        name: 'Sophia Thomas',
        email: 'sophia@example.com',
        role: 'User',
        status: 'Active',
        joinedAt: 'Dec 09, 2026',
        initials: 'ST',
    },
];

const avatarColors = [
    'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400',
    'bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-400',
    'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400',
    'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400',
];

export default function Users() {
    const [users, setUsers] = useState<User[]>(initialUsers);

    const [isUsersLoaded, setIsUsersLoaded] = useState(false);

    const [toast, setToast] = useState('');
    const [toastId, setToastId] = useState(0);

    const showToast = (message: string) => {
        setToast(message);
        setToastId((previous) => previous + 1);
    };

    useEffect(() => {
        if (!toast) return;

        const timer = setTimeout(() => {
            setToast('');
        }, 3000);

        return () => clearTimeout(timer);
    }, [toast, toastId]);

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState<User | null>(null);
    const [deletingUser, setDeletingUser] = useState<User | null>(null);

    const [newUser, setNewUser] = useState({
        name: '',
        email: '',
        role: 'User' as UserRole,
        status: 'Active' as UserStatus,
    });

    const [formError, setFormError] = useState('');

    const [search, setSearch] = useState('');
    const [roleFilter, setRoleFilter] = useState('All');
    const [statusFilter, setStatusFilter] = useState('All');
    const [currentPage, setCurrentPage] = useState(1);

    // Load users from localStorage
    useEffect(() => {
        try {
            const savedUsers = window.localStorage.getItem('dashboard-users');

            if (savedUsers) {
                const parsedUsers: User[] = JSON.parse(savedUsers);

                if (Array.isArray(parsedUsers)) {
                    setUsers(parsedUsers);
                }
            }
        } catch (error) {
            console.error('Failed to load users:', error);
        } finally {
            setIsUsersLoaded(true);
        }
    }, []);

    // Save users to localStorage
    useEffect(() => {
        if (!isUsersLoaded) return;

        try {
            window.localStorage.setItem(
                'dashboard-users',
                JSON.stringify(users),
            );
        } catch (error) {
            console.error('Failed to save users:', error);
        }
    }, [users, isUsersLoaded]);

    const handleAddUser = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const normalizedEmail = newUser.email.trim().toLowerCase();
        const name = newUser.name.trim();

        if (!name) {
            setFormError('Full name is required.');
            return;
        }

        const emailExists = users.some(
            (user) => user.email.toLowerCase() === normalizedEmail && user.id !== editingUser?.id,
        );

        if (emailExists) {
            setFormError('Email address is already registered.');
            return;
        }

        const initials = name
            .split(/\s+/)
            .slice(0, 2)
            .map((part) => part[0])
            .join('')
            .toUpperCase();

        if (editingUser) {
            setUsers((previous) =>
                previous.map((user) =>
                    user.id === editingUser.id
                        ? {
                              ...user,
                              name,
                              email: normalizedEmail,
                              role: newUser.role,
                              status: newUser.status,
                              initials,
                          }
                        : user,
                ),
            );
        } else {
            const newEntry: User = {
                id: Math.max(0, ...users.map((user) => user.id)) + 1,
                name,
                email: normalizedEmail,
                role: newUser.role,
                status: newUser.status,
                joinedAt: new Date().toLocaleDateString('en-US', {
                    month: 'short',
                    day: '2-digit',
                    year: 'numeric',
                }),
                initials,
            };

            setUsers((previous) => [newEntry, ...previous]);
        }

        setSearch('');
        setRoleFilter('All');
        setStatusFilter('All');
        setCurrentPage(1);

        setNewUser({
            name: '',
            email: '',
            role: 'User',
            status: 'Active',
        });

        setEditingUser(null);
        setFormError('');
        showToast(
            editingUser
                ? 'User updated successfully'
                : 'User created successfully',
        );
        setIsAddModalOpen(false); 
    };

    const handleDeleteUser = () => {
        if (!deletingUser) return;

        const isVisibleInFilteredUsers = filteredUsers.some(
            (user) => user.id === deletingUser.id,
        );

        const remainingFilteredCount =
            filteredUsers.length - (isVisibleInFilteredUsers ? 1 : 0);

        const remainingTotalPages = Math.ceil(
            remainingFilteredCount / itemsPerPage,
        );

        setUsers((previous) =>
            previous.filter((user) => user.id !== deletingUser.id),
        );

        if (currentPage > remainingTotalPages) {
            setCurrentPage(Math.max(1, remainingTotalPages));
        }

        showToast('User deleted successfully');
        setDeletingUser(null);
    };

    const itemsPerPage = 5;

    const filteredUsers = useMemo(() => {
        return users.filter((user) => {
            const matchesSearch =
                user.name.toLowerCase().includes(search.toLowerCase()) ||
                user.email.toLowerCase().includes(search.toLowerCase());

            const matchesRole = roleFilter === 'All' || user.role === roleFilter;

            const matchesStatus = statusFilter === 'All' || user.status === statusFilter;

            return matchesSearch && matchesRole && matchesStatus;
        });
    }, [users, search, roleFilter, statusFilter]);

    const totalPages = Math.max(1, Math.ceil(filteredUsers.length / itemsPerPage));

    const safePage = Math.min(currentPage, totalPages);

    const paginatedUsers = filteredUsers.slice((safePage - 1) * itemsPerPage, safePage * itemsPerPage);

    const activeUsers = users.filter((user) => user.status === 'Active').length;

    const inactiveUsers = users.filter((user) => user.status === 'Inactive').length;

    const stats = [
        {
            label: 'Total Users',
            value: users.length,
            icon: UsersIcon,
            color: 'text-blue-600 dark:text-blue-400',
            bg: 'bg-blue-50 dark:bg-blue-500/10',
        },
        {
            label: 'Active Users',
            value: activeUsers,
            icon: UserCheck,
            color: 'text-emerald-600 dark:text-emerald-400',
            bg: 'bg-emerald-50 dark:bg-emerald-500/10',
        },
        {
            label: 'Inactive Users',
            value: inactiveUsers,
            icon: UserX,
            color: 'text-amber-600 dark:text-amber-400',
            bg: 'bg-amber-50 dark:bg-amber-500/10',
        },
    ];

    return (
        <DashboardLayout>
            {toast && (
                <div className="fixed right-5 top-5 z-[100] flex items-center gap-3 rounded-xl border border-emerald-200 bg-white px-4 py-3 shadow-lg dark:border-emerald-500/20 dark:bg-slate-900">
                    <CheckCircle2
                        size={20}
                        className="shrink-0 text-emerald-500"
                    />

                    <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
                        {toast}
                    </p>

                    <button
                        type="button"
                        onClick={() => setToast('')}
                        className="ml-2 text-slate-400 transition hover:text-slate-700 dark:hover:text-white"
                        aria-label="Close notification"
                    >
                        <X size={16} />
                    </button>
                </div>
            )}
            <div className="space-y-7">
                {/* Page Header */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                            Users Management
                        </h1>
                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                            Manage your users, roles, and account status.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => {
                            setEditingUser(null);
                            setNewUser({
                                name: '',
                                email: '',
                                role: 'User',
                                status: 'Active',
                            });
                            setFormError('');
                            setIsAddModalOpen(true);
                        }}
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-slate-950"
                    >
                        <Plus size={18} />
                        Add User
                    </button>
                </div>

                {/* Statistics */}
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {stats.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <div
                                key={stat.label}
                                className="rounded-xl border border-slate-300 bg-white p-5 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900"
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                                            {stat.label}
                                        </p>
                                        <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
                                            {stat.value.toLocaleString()}
                                        </p>
                                    </div>

                                    <div
                                        className={`flex size-12 items-center justify-center rounded-xl ${stat.bg} ${stat.color}`}
                                    >
                                        <Icon size={23} />
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Users Table */}
                <section className="overflow-hidden rounded-xl border border-slate-300 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    {/* Table Header */}
                    <div className="border-b border-slate-200 p-5 dark:border-slate-800">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h2 className="font-semibold text-slate-900 dark:text-white">All Users</h2>
                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                    A list of all registered users.
                                </p>
                            </div>

                            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                                {filteredUsers.length} users found
                            </span>
                        </div>

                        {/* Search and Filters */}
                        <div className="mt-5 flex flex-col gap-3 md:flex-row">
                            <div className="relative min-w-0 flex-1">
                                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="search"
                                    value={search}
                                    onChange={(event) => {
                                        setSearch(event.target.value);
                                        setCurrentPage(1);
                                    }}
                                    placeholder="Search name or email..."
                                    aria-label="Search users"
                                    className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                                />
                            </div>

                            <select
                                value={roleFilter}
                                onChange={(event) => {
                                    setRoleFilter(event.target.value);
                                    setCurrentPage(1);
                                }}
                                aria-label="Filter by role"
                                className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                            >
                                <option value="All">All Roles</option>
                                <option value="Administrator">Administrator</option>
                                <option value="Editor">Editor</option>
                                <option value="User">User</option>
                            </select>

                            <select
                                value={statusFilter}
                                onChange={(event) => {
                                    setStatusFilter(event.target.value);
                                    setCurrentPage(1);
                                }}
                                aria-label="Filter by status"
                                className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                            >
                                <option value="All">All Status</option>
                                <option value="Active">Active</option>
                                <option value="Inactive">Inactive</option>
                            </select>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
                                <tr>
                                    <th className="px-5 py-3 font-semibold">User</th>
                                    <th className="px-5 py-3 font-semibold">Role</th>
                                    <th className="px-5 py-3 font-semibold">Joined Date</th>
                                    <th className="px-5 py-3 font-semibold">Status</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {paginatedUsers.length > 0 ? (
                                    paginatedUsers.map((user) => (
                                        <tr
                                            key={user.id}
                                            className="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50"
                                        >
                                            <td className="whitespace-nowrap px-5 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div
                                                        className={`flex size-10 items-center justify-center rounded-full text-xs font-bold ${avatarColors[(user.id - 1) % avatarColors.length]}`}
                                                    >
                                                        {user.initials}
                                                    </div>

                                                    <div>
                                                        <p className="font-semibold text-slate-900 dark:text-slate-100">
                                                            {user.name}
                                                        </p>
                                                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                                                            {user.email}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-4">
                                                <span className="text-slate-600 dark:text-slate-300">{user.role}</span>
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-4 text-slate-600 dark:text-slate-400">
                                                {user.joinedAt}
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-4">
                                                <span
                                                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${
                                                        user.status === 'Active'
                                                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400'
                                                            : 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
                                                    }`}
                                                >
                                                    <span
                                                        className={`mr-1.5 size-1.5 rounded-full ${
                                                            user.status === 'Active' ? 'bg-emerald-500' : 'bg-slate-400'
                                                        }`}
                                                    />
                                                    {user.status}
                                                </span>
                                            </td>
                                            <td className="whitespace-nowrap px-6 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => {
                                                            setEditingUser(user);
                                                            setNewUser({
                                                                name: user.name,
                                                                email: user.email,
                                                                role: user.role,
                                                                status: user.status,
                                                            });
                                                            setFormError('');
                                                            setIsAddModalOpen(true);
                                                        }}
                                                        className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                                                    >
                                                        <Pencil size={15} />
                                                        Edit
                                                    </button>

                                                    <button
                                                        type="button"
                                                        onClick={() => setDeletingUser(user)}
                                                        className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 dark:border-red-500/20 dark:text-red-400 dark:hover:bg-red-500/10"
                                                    >
                                                        <Trash2 size={15} />
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={5}
                                            className="px-5 py-12 text-center text-slate-500 dark:text-slate-400"
                                        >
                                            No users found. Try changing your search or filters.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 px-5 py-4 dark:border-slate-800">
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Showing{' '}
                            <span className="font-semibold text-slate-700 dark:text-slate-200">
                                {filteredUsers.length === 0 ? 0 : (safePage - 1) * itemsPerPage + 1}
                            </span>{' '}
                            to{' '}
                            <span className="font-semibold text-slate-700 dark:text-slate-200">
                                {Math.min(safePage * itemsPerPage, filteredUsers.length)}
                            </span>{' '}
                            of{' '}
                            <span className="font-semibold text-slate-700 dark:text-slate-200">
                                {filteredUsers.length}
                            </span>{' '}
                            results
                        </p>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                                disabled={safePage === 1}
                                aria-label="Previous page"
                                className="rounded-lg border border-slate-300 p-2 text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                            >
                                <ChevronLeft size={17} />
                            </button>

                            <span className="px-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                                Page {safePage} of {totalPages}
                            </span>

                            <button
                                type="button"
                                onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                                disabled={safePage === totalPages}
                                aria-label="Next page"
                                className="rounded-lg border border-slate-300 p-2 text-slate-600 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                            >
                                <ChevronRight size={17} />
                            </button>
                        </div>
                    </div>
                </section>
            </div>

            {/* Add User Modal */}
            {isAddModalOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
                    onClick={() => setIsAddModalOpen(false)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="add-user-title"
                        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
                        onClick={(event) => event.stopPropagation()}
                    >
                        {/* Modal Header */}
                        <div className="flex items-center justify-between border-b border-slate-200 p-5 dark:border-slate-800">
                            <div>
                                <h2 id="add-user-title" className="text-lg font-bold text-slate-900 dark:text-white">
                                    {editingUser ? 'Edit User' : 'Add New User'}
                                </h2>
                                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                    Create a new user account.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    setIsAddModalOpen(false);
                                    setEditingUser(null);
                                    setFormError('');
                                    setNewUser({
                                        name: '',
                                        email: '',
                                        role: 'User',
                                        status: 'Active',
                                    });
                                }}
                                aria-label="Close modal"
                                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Modal Form */}
                        <form onSubmit={handleAddUser} className="space-y-5 p-5">
                            <div>
                                <label
                                    htmlFor="user-name"
                                    className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                                >
                                    Full Name
                                </label>

                                <input
                                    id="user-name"
                                    type="text"
                                    required
                                    value={newUser.name}
                                    onChange={(event) => {
                                        setNewUser({
                                            ...newUser,
                                            name: event.target.value,
                                        });
                                        setFormError('');
                                    }}
                                    placeholder="Enter full name"
                                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="user-email"
                                    className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                                >
                                    Email Address
                                </label>

                                <input
                                    id="user-email"
                                    type="email"
                                    required
                                    value={newUser.email}
                                    onChange={(event) => {
                                        setNewUser({
                                            ...newUser,
                                            email: event.target.value,
                                        });
                                        setFormError('');
                                    }}
                                    placeholder="name@example.com"
                                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                />
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="user-role"
                                        className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                                    >
                                        Role
                                    </label>

                                    <select
                                        id="user-role"
                                        value={newUser.role}
                                        onChange={(event) =>
                                            setNewUser({
                                                ...newUser,
                                                role: event.target.value as UserRole,
                                            })
                                        }
                                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                    >
                                        <option value="Administrator">Administrator</option>
                                        <option value="Editor">Editor</option>
                                        <option value="User">User</option>
                                    </select>
                                </div>

                                <div>
                                    <label
                                        htmlFor="user-status"
                                        className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                                    >
                                        Status
                                    </label>

                                    <select
                                        id="user-status"
                                        value={newUser.status}
                                        onChange={(event) =>
                                            setNewUser({
                                                ...newUser,
                                                status: event.target.value as UserStatus,
                                            })
                                        }
                                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                                    >
                                        <option value="Active">Active</option>
                                        <option value="Inactive">Inactive</option>
                                    </select>
                                </div>
                            </div>

                            {formError && (
                                <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400">
                                    {formError}
                                </p>
                            )}

                            {/* Modal Actions */}
                            <div className="flex justify-end gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsAddModalOpen(false);
                                        setEditingUser(null);
                                        setFormError('');
                                        setNewUser({
                                            name: '',
                                            email: '',
                                            role: 'User',
                                            status: 'Active',
                                        });
                                    }}
                                    className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                                >
                                    <Plus size={16} />
                                    {editingUser ? 'Save Changes' : 'Create User'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            {/* Delete Confirmation Modal */}
            {deletingUser && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
                    onClick={() => setDeletingUser(null)}
                >
                    <div
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby="delete-user-title"
                        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-900"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="flex size-12 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400">
                            <AlertTriangle size={24} />
                        </div>

                        <h2
                            id="delete-user-title"
                            className="mt-4 text-lg font-bold text-slate-900 dark:text-white"
                        >
                            Delete User?
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-slate-500 dark:text-slate-400">
                            Are you sure you want to delete{' '}
                            <span className="font-semibold text-slate-900 dark:text-white">
                                {deletingUser.name}
                            </span>
                            ? This action cannot be undone.
                        </p>

                        <div className="mt-6 flex justify-end gap-3">
                            <button
                                type="button"
                                onClick={() => setDeletingUser(null)}
                                className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={handleDeleteUser}
                                className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700"
                            >
                                <Trash2 size={16} />
                                Delete User
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </DashboardLayout>

    );
}
