import { useNavigate } from 'react-router-dom';
import {
    AlertTriangle,
    BarChart3,
    MapPin,
    Minus,
    TrendingDown,
    TrendingUp,
} from 'lucide-react';

import { SectionHeader } from '../../ui/SectionHeader';
import { NavigateButton } from '../../ui/NavigateButton';
import { ChartPanel } from '../../ui/ChartPanel';
import { Panel } from '../../ui/Panel';
import { BarChart } from '../../charts/BarChart';
import { Badge } from '../../ui/Badge';
import { EmptyChart } from '../../ui/EmptyChart';

import type { ChartData } from '@/types';
import { EmptyState } from '../../ui/EmptyState';

type BoothMonitoringProps = {
    boothStatusData: ChartData[];
    boothPerformanceData: ChartData[];
    criticalBoothsData: any[];
};

export const BoothMonitoring = ({
    boothStatusData,
    boothPerformanceData,
    criticalBoothsData,
}: BoothMonitoringProps) => {
    const navigate = useNavigate();

    const hasStatusData = boothStatusData.some(item => item.value > 0);
    const hasPerformanceData = boothPerformanceData.some(item => item.value > 0);
    const hasBooths = criticalBoothsData.length > 0;

    return (
        <section>
            <SectionHeader
                title="Booth status, performance and critical watchlist"
                description="Track booth health, performance levels and locations that need urgent field follow-up."
                border="border-emerald-500"
                action={
                    <NavigateButton
                        navigateTo={() => navigate("/booths")}
                        text="View Booths"
                    />
                }
            />

            <div className="grid gap-6 xl:grid-cols-2 mb-8">
                <ChartPanel title="Booth Status">
                    {hasStatusData ? (
                        <BarChart data={boothStatusData} />
                    ) : (
                        <EmptyChart
                            text="No Booth Status Data"
                            subtext="Booth status distribution will appear once data is available."
                            icon={BarChart3}
                        />
                    )}
                </ChartPanel>

                <ChartPanel title="Booth Performance">
                    {hasPerformanceData ? (
                        <BarChart data={boothPerformanceData} />
                    ) : (
                        <EmptyChart
                            text="No Performance Data"
                            subtext="Performance analytics will appear once turnout data is recorded."
                            icon={BarChart3}
                        />
                    )}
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
                    {!hasBooths ? (
                        <EmptyState
                            text="No Critical Booths Found"
                            subtext="Booth risk data will appear once monitoring starts."
                            icon={AlertTriangle}
                        />
                    ) : (
                        <div className="overflow-hidden rounded-2xl h-100 overflow-y-auto border border-slate-200 shadow-md shadow-slate-300">
                            <div className="overflow-x-auto">

                                <table className="w-full min-w-[780px] table-fixed text-left">
                                    <colgroup>
                                        <col className="w-[25%]" />
                                        <col className="w-[35%]" />
                                        <col className="w-[25%]" />
                                        <col className="w-[15%]" />
                                    </colgroup>

                                    <thead className="bg-slate-100 text-[11px] font-black uppercase tracking-[0.18em] text-slate-500">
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
                                                            <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                                                                isCritical
                                                                    ? 'bg-red-100 text-red-600'
                                                                    : 'bg-amber-100 text-amber-600'
                                                            }`}>
                                                                <AlertTriangle size={18} strokeWidth={2.5} />
                                                            </div>

                                                            <p className="font-bold text-slate-900">
                                                                Booth {item.booth}
                                                            </p>
                                                        </div>
                                                    </td>

                                                    <td className="px-5 py-5">
                                                        <div className="flex items-start gap-2">
                                                            <MapPin size={16} className="mt-0.5 text-slate-400" />
                                                            <p className="truncate font-semibold text-slate-600">
                                                                {item.location}
                                                            </p>
                                                        </div>
                                                    </td>

                                                    <td className="px-5 py-5">
                                                        <div className="flex items-center gap-3">

                                                            <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                                                                isTurnoutUp
                                                                    ? 'bg-emerald-100 text-emerald-600'
                                                                    : isTurnoutDown
                                                                        ? 'bg-red-100 text-red-600'
                                                                        : 'bg-amber-100 text-amber-600'
                                                            }`}>
                                                                <TrendIcon size={17} strokeWidth={2.5} />
                                                            </div>

                                                            <div>
                                                                <p className="font-bold text-slate-900">
                                                                    {item.turnout}%
                                                                </p>
                                                                <p className={`mt-1 font-semibold ${turnoutTone}`}>
                                                                    {turnoutLabel} last week
                                                                </p>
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
                    )}
                </div>
            </Panel>
        </section>
    );
};
