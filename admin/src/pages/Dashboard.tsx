import {
    AlertTriangle,
    BarChart3,
    Bot,
    Droplets,
    ShieldCheck,
    Target,
    TrendingUp,
    UsersRound,
    Vote,
} from 'lucide-react';
import { motion, type Variants } from 'framer-motion';
import { StatCard } from '../components/ui/StatCard';

const kpis = [
    {
        title: 'Total Voters',
        value: '25',
        helper: 'Voters database records',
        icon: UsersRound,
        iconClassName: 'text-blue-600',
    },
    {
        title: 'Total Booths',
        value: '315',
        helper: 'Booths under tracking',
        icon: Vote,
        iconClassName: 'text-emerald-600',
    },
    {
        title: 'Critical Booths',
        value: '18',
        helper: 'Status marked critical',
        icon: AlertTriangle,
        iconClassName: 'text-red-600',
    },
    {
        title: 'Public Mood',
        value: '75%',
        helper: 'Overall sentiment score',
        icon: TrendingUp,
        iconClassName: 'text-amber-600',
    },
];

const sentimentBreakdown = [
    {
        label: 'Positive',
        value: 62,
        className: 'bg-emerald-500',
    },
    {
        label: 'Neutral',
        value: 25,
        className: 'bg-slate-400',
    },
    {
        label: 'Negative',
        value: 13,
        className: 'bg-red-500',
    },
];

const boothStatus = [
    {
        label: 'Active',
        value: 72,
        className: 'bg-emerald-500',
    },
    {
        label: 'Watch',
        value: 19,
        className: 'bg-amber-500',
    },
    {
        label: 'Critical',
        value: 9,
        className: 'bg-red-500',
    },
];

const boothPerformance = [
    {
        label: 'Strong',
        value: 45,
        className: 'bg-emerald-500',
    },
    {
        label: 'Moderate',
        value: 35,
        className: 'bg-blue-500',
    },
    {
        label: 'Weak',
        value: 15,
        className: 'bg-red-500',
    },
    {
        label: 'Unknown',
        value: 5,
        className: 'bg-slate-400',
    },
];

const voterCategory = [
    {
        label: 'Gen',
        value: 8,
        className: 'bg-blue-600',
    },
    {
        label: 'OBC',
        value: 7,
        className: 'bg-emerald-600',
    },
    {
        label: 'SC',
        value: 6,
        className: 'bg-amber-500',
    },
    {
        label: 'ST',
        value: 3,
        className: 'bg-red-500',
    },
];

const issueSeverity = [
    {
        title: 'Water Scarcity',
        value: 95,
        icon: Droplets,
        iconClassName: 'text-red-600',
        barClassName: 'bg-red-500',
    },
    {
        title: 'Youth Unemployment',
        value: 82,
        icon: UsersRound,
        iconClassName: 'text-amber-600',
        barClassName: 'bg-amber-500',
    },
    {
        title: 'Healthcare Infrastructure',
        value: 78,
        icon: ShieldCheck,
        iconClassName: 'text-blue-600',
        barClassName: 'bg-blue-600',
    },
];

const strategyProgress = [
    {
        title: 'Youth Outreach',
        value: 85,
        icon: Target,
        iconClassName: 'text-emerald-600',
        barClassName: 'bg-emerald-500',
    },
    {
        title: 'Booth Strengthening',
        value: 78,
        icon: Vote,
        iconClassName: 'text-blue-600',
        barClassName: 'bg-blue-600',
    },
    {
        title: 'Issue Response',
        value: 72,
        icon: AlertTriangle,
        iconClassName: 'text-amber-600',
        barClassName: 'bg-amber-500',
    },
];

const turnoutByRegion = [
    {
        label: 'North',
        value: 68,
        className: 'bg-blue-600',
    },
    {
        label: 'Central',
        value: 74,
        className: 'bg-emerald-500',
    },
    {
        label: 'South',
        value: 61,
        className: 'bg-amber-500',
    },
];

const criticalBooths = [
    {
        booth: '#103',
        location: 'Gram Panchayat Bhawan, Fatehgarh',
        turnout: '73%',
        status: 'Critical',
    },
    {
        booth: '#107',
        location: 'Anganwadi Center, Khara',
        turnout: '48%',
        status: 'Critical',
    },
    {
        booth: '#110',
        location: 'Govt. School, Ramsar',
        turnout: '35%',
        status: 'Pending',
    },
];

const trendingTopics = [
    {
        title: 'Youth Employment Promises',
        type: 'Positive',
        value: '85%',
    },
    {
        title: 'Water Crisis Solutions',
        type: 'Neutral',
        value: '58%',
    },
    {
        title: 'Opposition Allegations',
        type: 'Negative',
        value: '65%',
    },
];

const containerAnimation: Variants = {
    hidden: {
        opacity: 0,
    },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
        },
    },
};

const itemAnimation: Variants = {
    hidden: {
        opacity: 0,
        y: 12,
    },
    show: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.35,
            ease: 'easeOut',
        },
    },
};

export function Dashboard() {
    return (
        <motion.div
            variants={containerAnimation}
            initial="hidden"
            animate="show"
            className="space-y-4"
        >
            <motion.div variants={itemAnimation} >
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                    Dashboard
                </h1>
            </motion.div>

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {kpis.map(kpi => (
                    <motion.div key={kpi.title} variants={itemAnimation}>
                        <StatCard {...kpi} />
                    </motion.div>
                ))}
            </section>

            <section className="grid gap-6 xl:grid-cols-3">
                <motion.div variants={itemAnimation} className="xl:col-span-2">
                    <ChartCard title="Booth Status" icon={BarChart3}>
                        <div className="space-y-4">
                            {boothStatus.map(item => (
                                <ProgressBar
                                    key={item.label}
                                    label={item.label}
                                    value={item.value}
                                    barClassName={item.className}
                                />
                            ))}
                        </div>
                    </ChartCard>
                </motion.div>
                <motion.div variants={itemAnimation}>
                    <ChartCard title="Sentiment Breakdown" icon={Bot}>
                        <StackedBar data={sentimentBreakdown} />
                        <div className="mt-5 space-y-3">
                            {sentimentBreakdown.map(item => (
                                <LegendRow
                                    key={item.label}
                                    label={item.label}
                                    value={`${item.value}%`}
                                    dotClassName={item.className}
                                />
                            ))}
                        </div>
                    </ChartCard>
                </motion.div>
            </section>

            <section className="grid gap-6 xl:grid-cols-2">
                <motion.div variants={itemAnimation}>
                    <ChartCard title="Voter Category Distribution">
                        <VerticalBars data={voterCategory} />
                    </ChartCard>
                </motion.div>
                <motion.div variants={itemAnimation}>
                    <ChartCard title="Booth Performance">
                        <div className="space-y-4">
                            {boothPerformance.map(item => (
                                <ProgressBar
                                    key={item.label}
                                    label={item.label}
                                    value={item.value}
                                    barClassName={item.className}
                                />
                            ))}
                        </div>
                    </ChartCard>
                </motion.div>
            </section>

            <section className="grid gap-6 xl:grid-cols-3">
                <motion.div variants={itemAnimation}>
                    <DataCard title="Major Issues">
                        <RankedList data={issueSeverity} />
                    </DataCard>
                </motion.div>
                <motion.div variants={itemAnimation}>
                    <DataCard title="Key Strategies">
                        <RankedList data={strategyProgress} />
                    </DataCard>
                </motion.div>
                <motion.div variants={itemAnimation}>
                    <ChartCard title="Turnout by Region">
                        <div className="space-y-4">
                            {turnoutByRegion.map(item => (
                                <ProgressBar
                                    key={item.label}
                                    label={item.label}
                                    value={item.value}
                                    barClassName="bg-blue-600"
                                />
                            ))}
                        </div>
                    </ChartCard>
                </motion.div>
            </section>

            <section className="grid gap-6 xl:grid-cols-2">
                <motion.div
                    variants={itemAnimation}
                    className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
                >
                    <div className="px-6 pt-4 pb-2">
                        <h2 className="text-lg font-bold tracking-tight text-slate-900">
                            Critical Booths
                        </h2>
                    </div>

                    <div>
                        {criticalBooths.map(item => (
                            <motion.div
                                key={item.booth}
                                whileHover={{
                                    x: 3,
                                }}
                                transition={{
                                    duration: 0.2,
                                    ease: 'easeOut',
                                }}
                                className="flex items-start justify-between gap-4 px-6 py-4 hover:bg-slate-50 transition-colors"
                            >
                                <div className="flex items-start gap-3">
                                    <div>
                                        <p className="font-semibold text-slate-900">
                                            {item.booth}
                                        </p>

                                        <p className="mt-1 text-sm text-slate-500">
                                            {item.location}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex shrink-0 flex-col items-end gap-2">
                                    <Badge
                                        label={item.status}
                                        tone={item.status === 'Critical' ? 'red' : 'slate'}
                                    />

                                    <span className="text-base font-semibold text-slate-900">
                                        {item.turnout}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    variants={itemAnimation}
                    className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
                >
                    <div className="px-6 pt-4 pb-2">
                        <h2 className="text-lg font-bold tracking-tight text-slate-800">
                            Trending Sentiment Topics
                        </h2>
                    </div>

                    <div>
                        {trendingTopics.map(item => (
                            <motion.div
                                key={item.title}
                                whileHover={{
                                    x: 3,
                                }}
                                transition={{
                                    duration: 0.2,
                                    ease: 'easeOut',
                                }}
                                className="flex items-center justify-between gap-4 px-6 py-4 hover:bg-slate-50 transition-colors"
                            >
                                <div className="min-w-0">
                                    <p className="font-semibold text-slate-900">
                                        {item.title}
                                    </p>

                                    <Badge
                                        label={item.type}
                                        tone={
                                            item.type === 'Positive'
                                                ? 'green'
                                                : item.type === 'Negative'
                                                ? 'red'
                                                : 'slate'
                                        }
                                    />
                                </div>

                                <span className={`${item.type === 'Positive'
                                                    ? 'text-green-600'
                                                    : item.type === 'Negative'
                                                    ? 'text-red-600'
                                                    : 'text-slate-600'} text-2xl font-bold`}>
                                    {item.value}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </section>
        </motion.div>
    );
}

type ChartCardProps = {
    title: string;
    icon?: typeof BarChart3;
    children: React.ReactNode;
};

function ChartCard({ title, icon: Icon, children }: ChartCardProps) {
    return (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <div className="mb-5 flex items-center justify-between gap-4">
                <h2 className="text-lg font-bold tracking-tight text-slate-900">
                    {title}
                </h2>
                {Icon ? <Icon size={20} className="text-slate-400" strokeWidth={2.4} /> : null}
            </div>
            {children}
        </div>
    );
}

function DataCard({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <h2 className="text-base font-bold tracking-tight text-slate-900">{title}</h2>
            <div className="mt-2">{children}</div>
        </div>
    );
}

function ProgressBar({
    label,
    value,
    barClassName,
}: {
    label: string;
    value: number;
    barClassName: string;
}) {
    return (
        <div>
            <div className="mb-1 flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-700">{label}</span>
                <span className="text-sm font-bold text-slate-900">{value}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-100">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${value}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className={`h-2 rounded-full ${barClassName}`}
                />
            </div>
        </div>
    );
}

function StackedBar({
    data,
}: {
    data: { label: string; value: number; className: string }[];
}) {
    return (
        <div className="h-3 flex overflow-hidden rounded-full bg-slate-100">
            {data.map(item => (
                <motion.div
                    key={item.label}
                    initial={{ width: 0 }}
                    animate={{ width: `${item.value}%` }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    className={item.className}
                />
            ))}
        </div>
    );
}

function VerticalBars({
    data,
}: {
    data: {
        label: string;
        value: number;
        className: string;
    }[];
}) {
    const max = Math.max(...data.map(item => item.value));

    return (
        <div className="h-72 pt-4">
            <div className="grid h-full grid-cols-4 items-end gap-4">
                {data.map(item => {
                    const height = Math.max((item.value / max) * 100);

                    return (
                        <div
                            key={item.label}
                            className="flex h-full flex-col items-center justify-end gap-2"
                        >
                            <span className="text-xs font-bold text-slate-900">
                                {item.value}
                            </span>

                            <div className="flex h-52 w-full items-end">
                                <motion.div
                                    initial={{
                                        height: 0,
                                    }}
                                    animate={{
                                        height: `${height}%`,
                                    }}
                                    className={`w-full rounded-t-lg ${item.className}`}
                                />
                            </div>

                            <span className="text-xs font-bold text-slate-500">
                                {item.label}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

type RankedItem = {
    title: string;
    value: number;
    icon: typeof Droplets;
    iconClassName: string;
    barClassName: string;
};

function RankedList({ data }: { data: RankedItem[] }) {
    return (
        <div className="divide-y divide-slate-100">
            {data.map(item => {
                const Icon = item.icon;
                return (
                    <div key={item.title} className="py-4">
                        <div className="mb-2 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <Icon size={19} className={item.iconClassName} strokeWidth={2.4} />
                                <span className="text-sm font-semibold text-slate-900">
                                    {item.title}
                                </span>
                            </div>
                            <span className="text-sm font-bold text-slate-900">
                                {item.value}%
                            </span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-100">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${item.value}%` }}
                                transition={{ duration: 0.8, ease: 'easeOut' }}
                                className={`h-2 rounded-full ${item.barClassName}`}
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

function LegendRow({
    label,
    value,
    dotClassName,
}: {
    label: string;
    value: string;
    dotClassName: string;
}) {
    return (
        <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${dotClassName}`} />
                <span className="text-sm font-semibold text-slate-700">{label}</span>
            </div>
            <span className="text-sm font-bold text-slate-900">{value}</span>
        </div>
    );
}

function Badge({
    label,
    tone = 'slate',
}: {
    label: string;
    tone?: 'slate' | 'red' | 'green' | 'amber' | 'blue';
}) {
    const toneClasses = {
        slate: 'bg-slate-100 text-slate-600',
        red: 'bg-red-50 text-red-600',
        green: 'bg-emerald-50 text-emerald-600',
        amber: 'bg-amber-50 text-amber-600',
        blue: 'bg-blue-50 text-blue-600',
    };

    return (
        <span
            className={[
                'px-2 py-1 text-[10px] font-bold rounded uppercase tracking-wider',
                toneClasses[tone],
            ].join(' ')}
        >
            {label}
        </span>
    );
}
