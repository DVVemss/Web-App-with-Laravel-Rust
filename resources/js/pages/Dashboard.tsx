import {
    Users,
    Wallet,
    ShoppingCart,
    Activity,
    TrendingUp,
    TrendingDown,
    ArrowUpRight,
    FilePlus2,
    UserRound,
    ShoppingBag,
    Settings,
    Clock3,
    CheckCircle2,
    AlertCircle,
    XCircle,
} from 'lucide-react';
import { useState } from 'react';
import {
    Bar,
    BarChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts';

import DashboardLayout from '../layouts/DashboardLayout';
import { useTheme } from '../contexts/ThemeContext';

const stats = [
    {
        title: 'Total Users',
        value: '1,284',
        change: '+12.5%',
        trend: 'up',
        description: 'Compared to last month',
        icon: Users,
        iconColor: 'text-blue-600 dark:text-blue-400',
        iconBg: 'bg-blue-50 dark:bg-blue-500/10',
    },
    {
        title: 'Total Revenue',
        value: '$24,500',
        change: '+8.2%',
        trend: 'up',
        description: 'Compared to last month',
        icon: Wallet,
        iconColor: 'text-emerald-600 dark:text-emerald-400',
        iconBg: 'bg-emerald-50 dark:bg-emerald-500/10',
    },
    {
        title: 'Total Orders',
        value: '856',
        change: '-2.4%',
        trend: 'down',
        description: 'Compared to last month',
        icon: ShoppingCart,
        iconColor: 'text-amber-600 dark:text-amber-400',
        iconBg: 'bg-amber-50 dark:bg-amber-500/10',
    },
    {
        title: 'Active Users',
        value: '642',
        change: '+4.6%',
        trend: 'up',
        description: 'Compared to last month',
        icon: Activity,
        iconColor: 'text-violet-600 dark:text-violet-400',
        iconBg: 'bg-violet-50 dark:bg-violet-500/10',
    },
];

const activities = [
    {
        id: 1,
        user: 'John Doe',
        action: 'Created a new account',
        date: 'Dec 09, 2026',
        time: '10:42 AM',
        status: 'Completed',
        type: 'user',
        initials: 'JD',
    },
    {
        id: 2,
        user: 'Jane Smith',
        action: 'Updated profile',
        date: 'Dec 09, 2026',
        time: '09:30 AM',
        status: 'Completed',
        type: 'profile',
        initials: 'JS',
    },
    {
        id: 3,
        user: 'Michael Brown',
        action: 'Placed a new order',
        date: 'Dec 08, 2026',
        time: '04:15 PM',
        status: 'Pending',
        type: 'order',
        initials: 'MB',
    },
    {
        id: 4,
        user: 'Sarah Wilson',
        action: 'Updated settings',
        date: 'Dec 08, 2026',
        time: '02:20 PM',
        status: 'Failed',
        type: 'settings',
        initials: 'SW',
    },
    {
        id: 5,
        user: 'David Lee',
        action: 'Created a new account',
        date: 'Dec 08, 2026',
        time: '11:05 AM',
        status: 'Completed',
        type: 'user',
        initials: 'DL',
    },
];

const overview = [
    { label: 'Server Usage', value: 65, color: 'bg-blue-500' },
    { label: 'Storage', value: 42, color: 'bg-emerald-500' },
    { label: 'Memory', value: 78, color: 'bg-amber-500' },
];

type RevenuePeriod = '7d' | '30d' | '12m';

const revenueData: Record<
    RevenuePeriod,
    { label: string; revenue: number }[]
> = {
    '7d': [
        { label: 'Dec 03', revenue: 1200 },
        { label: 'Dec 04', revenue: 1800 },
        { label: 'Dec 05', revenue: 1500 },
        { label: 'Dec 06', revenue: 2300 },
        { label: 'Dec 07', revenue: 2100 },
        { label: 'Dec 08', revenue: 2800 },
        { label: 'Dec 09', revenue: 2500 },
    ],

    '30d': [
        { label: 'Nov 10', revenue: 4200 },
        { label: 'Nov 15', revenue: 5800 },
        { label: 'Nov 20', revenue: 4900 },
        { label: 'Nov 25', revenue: 7200 },
        { label: 'Nov 30', revenue: 6500 },
        { label: 'Dec 05', revenue: 8100 },
        { label: 'Dec 09', revenue: 7500 },
    ],

    '12m': [
        { label: 'Jan', revenue: 12000 },
        { label: 'Feb', revenue: 15000 },
        { label: 'Mar', revenue: 13500 },
        { label: 'Apr', revenue: 18000 },
        { label: 'May', revenue: 16500 },
        { label: 'Jun', revenue: 21000 },
        { label: 'Jul', revenue: 19500 },
        { label: 'Aug', revenue: 24000 },
        { label: 'Sep', revenue: 22000 },
        { label: 'Oct', revenue: 28000 },
        { label: 'Nov', revenue: 25500 },
        { label: 'Dec', revenue: 32000 },
    ],
};

export default function Dashboard() {
    const [period, setPeriod] = useState<RevenuePeriod>('12m');
    const { resolvedTheme } = useTheme();

    const isDark = resolvedTheme === 'dark';

    return (
        <DashboardLayout>
            {/* Welcome */}
            <section className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                        Welcome back, Admin!
                    </h2>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        Here is what is happening with your application today.
                    </p>
                </div>

                <button
                    type="button"
                    className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
                >
                    + Generate Report
                </button>
            </section>

            {/* Statistics */}
            <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    const TrendIcon =
                        stat.trend === 'up' ? TrendingUp : TrendingDown;

                    const isPositive = stat.trend === 'up';

                    return (
                        <div
                            key={stat.title}
                            className="group rounded-xl border border-slate-300 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
                        >
                            <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                                    {stat.title}
                                </p>

                                <div
                                    className={`flex size-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${stat.iconBg}`}
                                >
                                    <Icon
                                        size={21}
                                        strokeWidth={2}
                                        className={stat.iconColor}
                                    />
                                </div>
                            </div>

                            <div className="mt-4 flex items-end justify-between">
                                <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                                    {stat.value}
                                </p>

                                <ArrowUpRight
                                    size={18}
                                    className="text-slate-300 transition-colors group-hover:text-blue-500 dark:text-slate-600 dark:group-hover:text-blue-400"
                                />
                            </div>

                            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                                <span
                                    className={`inline-flex items-center gap-1 rounded-full px-2 py-1 font-semibold ${
                                        isPositive
                                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400'
                                            : 'bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400'
                                    }`}
                                >
                                    <TrendIcon size={13} />
                                    {stat.change}
                                </span>

                                <span className="text-slate-400 dark:text-slate-500">
                                    {stat.description}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </section>

            {/* Revenue and Quick Overview */}
            <section className="grid gap-5 xl:grid-cols-3">
                {/* Revenue Chart */}
                <div className="rounded-xl border border-slate-300 bg-white p-5 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900 xl:col-span-2">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h3 className="font-semibold text-slate-900 dark:text-white">
                                Revenue Overview
                            </h3>
                            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                                {period === '7d'
                                    ? 'Revenue over the last 7 days'
                                    : period === '30d'
                                    ? 'Revenue over the last 30 days'
                                    : 'Revenue over the last 12 months'}
                            </p>
                        </div>

                        <select
                            value={period}
                            onChange={(event) =>
                                setPeriod(event.target.value as RevenuePeriod)
                            }
                            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                            <option value="7d">Last 7 days</option>
                            <option value="30d">Last 30 days</option>
                            <option value="12m">Last 12 months</option>
                        </select>
                </div>
                <div className="mt-8 h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={revenueData[period]}
                            margin={{
                                top: 10,
                                right: 10,
                                left: -15,
                                bottom: 0,
                            }}
                        >
                            <CartesianGrid
                                strokeDasharray="3 3"
                                vertical={false}
                                stroke={isDark ? '#334155' : '#e2e8f0'}
                            />

                            <XAxis
                                dataKey="label"
                                axisLine={false}
                                tickLine={false}
                                tick={{
                                    fill: isDark ? '#94a3b8' : '#64748b',
                                    fontSize: 12,
                                }}
                                dy={10}
                            />

                            <YAxis
                                axisLine={false}
                                tickLine={false}
                                tick={{
                                    fill: isDark ? '#94a3b8' : '#64748b',
                                    fontSize: 12,
                                }}
                                tickFormatter={(value: number) =>
                                    `$${value / 1000}k`
                                }
                            />

                            <Tooltip
                                cursor={{
                                    fill: isDark ? '#1e293b' : '#f1f5f9',
                                }}
                                contentStyle={{
                                    backgroundColor: isDark ? '#0f172a' : '#ffffff',
                                    border: `1px solid ${isDark ? '#334155' : '#e2e8f0'}`,
                                    borderRadius: '10px',
                                    color: isDark ? '#f1f5f9' : '#0f172a',
                                }}
                                formatter={(value) => [
                                    `$${Number(value).toLocaleString('en-US')}`,
                                    'Revenue',
                                ]}
                            />

                            <Bar
                                dataKey="revenue"
                                name="Revenue"
                                fill="#3b82f6"
                                radius={[6, 6, 0, 0]}
                                maxBarSize={42}
                                isAnimationActive={true}
                                animationDuration={700}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                </div>

                {/* Quick Overview */}
                <div className="rounded-xl border border-slate-300 bg-white p-5 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900">
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                        Quick Overview
                    </h3>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        Application performance
                    </p>

                    <div className="mt-8 space-y-6">
                        {overview.map((item) => (
                            <div key={item.label}>
                                <div className="mb-2 flex justify-between text-sm">
                                    <span className="text-slate-600 dark:text-slate-400">
                                        {item.label}
                                    </span>
                                    <span className="font-semibold text-slate-900 dark:text-slate-200">
                                        {item.value}%
                                    </span>
                                </div>

                                <div
                                    className="h-2 rounded-full bg-slate-100 dark:bg-slate-800"
                                    role="progressbar"
                                    aria-label={item.label}
                                    aria-valuenow={item.value}
                                    aria-valuemin={0}
                                    aria-valuemax={100}
                                >
                                    <div
                                        className={`h-2 rounded-full ${item.color}`}
                                        style={{ width: `${item.value}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            {/* Recent Activity */}
            <section className="overflow-hidden rounded-xl border border-slate-300 bg-white shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-300 p-5 dark:border-slate-800">
                    <div>
                        <h3 className="font-semibold text-slate-900 dark:text-white">
                            Recent Activity
                        </h3>
                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                            Latest user activities
                        </p>
                    </div>

                    <button
                        type="button"
                        className="text-sm font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                    >
                        View All →
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
                            <tr>
                                <th className="px-5 py-3 font-semibold">User</th>
                                <th className="px-5 py-3 font-semibold">Activity</th>
                                <th className="px-5 py-3 font-semibold">Date</th>
                                <th className="px-5 py-3 font-semibold">Status</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {activities.map((activity) => {
                                const activityIcons = {
                                    user: FilePlus2,
                                    profile: UserRound,
                                    order: ShoppingBag,
                                    settings: Settings,
                                };

                                const ActivityIcon =
                                    activityIcons[
                                        activity.type as keyof typeof activityIcons
                                    ];

                                const statusStyles = {
                                    Completed:
                                        'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400',
                                    Pending:
                                        'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400',
                                    Failed:
                                        'bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400',
                                };

                                const statusIcons = {
                                    Completed: CheckCircle2,
                                    Pending: Clock3,
                                    Failed: XCircle,
                                };

                                const StatusIcon =
                                    statusIcons[
                                        activity.status as keyof typeof statusIcons
                                    ];

                                const avatarColors = [
                                    'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-400',
                                    'bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-400',
                                    'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400',
                                    'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400',
                                ];

                                const avatarColor =
                                    avatarColors[(activity.id - 1) % avatarColors.length];

                                return (
                                    <tr
                                        key={activity.id}
                                        className="text-slate-900 transition-colors hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800/50"
                                    >
                                        <td className="whitespace-nowrap px-5 py-4">
                                            <div className="flex items-center gap-3">
                                                <div
                                                    className={`flex size-10 items-center justify-center rounded-full text-xs font-bold ${avatarColor}`}
                                                >
                                                    {activity.initials}
                                                </div>

                                                <span className="font-medium">
                                                    {activity.user}
                                                </span>
                                            </div>
                                        </td>

                                        <td className="whitespace-nowrap px-5 py-4">
                                            <div className="flex items-center gap-2.5">
                                                <span className="flex size-8 items-center justify-center rounded-lg bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                                                    <ActivityIcon size={16} />
                                                </span>

                                                <span className="text-slate-600 dark:text-slate-400">
                                                    {activity.action}
                                                </span>
                                            </div>
                                        </td>

                                        <td className="whitespace-nowrap px-5 py-4">
                                            <div className="flex flex-col gap-1">
                                                <span className="text-slate-700 dark:text-slate-300">
                                                    {activity.date}
                                                </span>

                                                <span className="text-xs text-slate-400 dark:text-slate-500">
                                                    {activity.time}
                                                </span>
                                            </div>
                                        </td>

                                        <td className="whitespace-nowrap px-5 py-4">
                                            <span
                                                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[activity.status as keyof typeof statusStyles]}`}
                                            >
                                                <StatusIcon size={13} />
                                                {activity.status}
                                            </span>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </section>
        </DashboardLayout>
    );
}
