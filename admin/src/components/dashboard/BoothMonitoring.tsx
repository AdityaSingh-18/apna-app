import { useNavigate } from 'react-router-dom';
import {
    AlertTriangle,
    Clock3,
    MapPin,
    Minus,
    TrendingDown,
    TrendingUp,
} from 'lucide-react';

import { SectionHeader } from '../ui/SectionHeader';
import { NavigateButton } from '../ui/NavigateButton';
import { ChartPanel } from '../ui/ChartPanel';
import { Panel } from '../ui/Panel';
import { BarChart } from '../charts/BarChart';
import { Badge } from '../ui/Badge';

import {
    boothPerformanceData,
    boothStatusData,
    criticalBoothsData,
} from '@/data/dashboardData';

export const BoothMonitoring = () => {
    const navigate = useNavigate();

    const criticalCount = criticalBoothsData.filter(
        item => item.status === 'Critical',
    ).length;

    const pendingCount = criticalBoothsData.filter(
        item => item.status === 'Pending',
    ).length;

    const averageTurnout = Math.round(
        criticalBoothsData.reduce((total, item) => total + item.turnout, 0) /
            criticalBoothsData.length,
    );

    return (
        <section>
            <SectionHeader
                title="Booth status, performance and critical watchlist"
                description="Track booth health, performance levels and locations that need urgent field follow-up."
                border="border-emerald-500"
                action={
                    <NavigateButton navigateTo={() => navigate("/booths")} text="View Booths" />
                }
            />

            <div className="grid gap-6 xl:grid-cols-2 mb-8">
                <ChartPanel title="Booth Status">
                    <BarChart data={boothStatusData} />
                </ChartPanel>

                <ChartPanel title="Booth Performance">
                    <BarChart data={boothPerformanceData} />
                </ChartPanel>
            </div>

            <Panel
                title="Critical Booths"
                description="Booths that need priority action from field teams."
                action={
                    <button onClick={() => navigate("/booths")}>
                        <span className="text-sm font-bold text-blue-600 hover:text-blue-700 cursor-pointer">
                            View all booths
                        </span>
                    </button>
                }
            >
                <div className="space-y-5">
                    <div className="grid gap-3 sm:grid-cols-3">
                        <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3">
                            <p className="text-xs font-black uppercase tracking-wider text-red-600">
                                Critical Booths
                            </p>

                            <p className="mt-1 text-2xl font-black text-red-600">
                                {criticalCount}
                            </p>
                        </div>

                        <div className="rounded-xl border border-amber-100 bg-amber-50 px-4 py-3">
                            <p className="text-xs font-black uppercase tracking-wider text-amber-600">
                                Status Pending
                            </p>

                            <p className="mt-1 text-2xl font-black text-amber-600">
                                {pendingCount}
                            </p>
                        </div>

                        <div className="rounded-xl border border-slate-200 bg-green-50 px-4 py-3">
                            <p className="text-xs font-black uppercase tracking-wider text-green-600">
                                Avg Turnout
                            </p>

                            <p className="mt-1 text-2xl font-black text-green-600">
                                {averageTurnout}%
                            </p>
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-md shadow-slate-300">
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[780px] table-fixed text-center">
                                <colgroup>
                                    <col className="w-[20%]" />
                                    <col className="w-[40%]" />
                                    <col className="w-[24%]" />
                                    <col className="w-[16%]" />
                                </colgroup>

                                <thead className="bg-[#f8f7f5] text-[11px] font-black uppercase tracking-[0.18em] text-slate-500">
                                    <tr>
                                        <th className="px-5 py-4">Booth</th>
                                        <th className="px-5 py-4">Location</th>
                                        <th className="px-5 py-4">Turnout</th>
                                        <th className="px-5 py-4">Status</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100 text-sm">
                                    {criticalBoothsData.map(item => {
                                        const isCritical = item.status === 'Critical';
                                        const StatusIcon = isCritical ? AlertTriangle : Clock3;

                                        const isTurnoutUp = item.change > 0;
                                        const isTurnoutDown = item.change < 0;
                                        const TrendIcon = isTurnoutUp
                                            ? TrendingUp
                                            : isTurnoutDown
                                            ? TrendingDown
                                            : Minus;

                                        const turnoutTone = isTurnoutUp
                                            ? 'text-green-600'
                                            : isTurnoutDown
                                            ? 'text-red-600'
                                            : 'text-amber-600';

                                        const turnoutLabel = isTurnoutUp
                                            ? `+${item.change}%`
                                            : `${item.change}%`;

                                        return (
                                            <tr
                                                key={item.booth}
                                                className="group transition-colors hover:bg-slate-50"
                                            >
                                                <td className="px-5 py-5">
                                                    <div className="flex items-center gap-3">
                                                        <div
                                                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl
                                                                ${isCritical
                                                                    ? 'bg-red-100 text-red-600'
                                                                    : 'bg-amber-100 text-amber-600'
                                                                }
                                                            `}
                                                        >
                                                            <StatusIcon
                                                                size={18}
                                                                strokeWidth={2.5}
                                                            />
                                                        </div>

                                                        <div>
                                                            <p className="font-bold text-slate-900">
                                                                Booth {item.booth}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className="px-5 py-5">
                                                    <div className="flex min-w-0 items-start gap-2">
                                                        <MapPin
                                                            size={16}
                                                            strokeWidth={2.4}
                                                            className="mt-0.5 shrink-0 text-slate-400"
                                                        />

                                                        <p className="truncate font-semibold text-slate-600">
                                                            {item.location}
                                                        </p>
                                                    </div>
                                                </td>

                                                <td className="px-5 py-5">
                                                    <div className="flex items-center gap-3">
                                                        <div
                                                            className={`flex h-9 w-9 items-center justify-center rounded-xl
                                                                ${isTurnoutUp
                                                                    ? 'bg-emerald-100 text-emerald-600'
                                                                    : isTurnoutDown
                                                                    ? 'bg-red-100 text-red-600'
                                                                    : 'bg-amber-100 text-amber-600'
                                                                }
                                                            `}
                                                        >
                                                            <TrendIcon
                                                                size={17}
                                                                strokeWidth={2.5}
                                                            />
                                                        </div>

                                                        <div>
                                                            <p className="font-bold text-slate-900">
                                                                {item.turnout}%
                                                            </p>

                                                            <div className={`mt-1 font-semibold ${turnoutTone}`}>
                                                                {`${turnoutLabel} last week`}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className="px-5 py-5">
                                                    <Badge
                                                        label={item.status}
                                                        tone={isCritical ? 'red' : 'amber'}
                                                    />
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </Panel>
        </section>
    );
}
