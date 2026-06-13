import {
    BarChart3,
    ChartPie,
    MapPinned,
} from 'lucide-react';

import { SectionHeader } from '../ui/SectionHeader';
import { Panel } from '../ui/Panel';
import { ChartPanel } from '../ui/ChartPanel';
import { BarChart } from '../charts/BarChart';
import { PieChart } from '../charts/PieChart';
import { LegendRow } from '../charts/LegendRow';
import { EmptyState } from '../ui/EmptyState';
import { EmptyChart } from '../ui/EmptyChart';

import mapImage from '@/assets/map.png';

import type { Booth } from '@/types/booths';
import { getTurnoutPercentage } from '@/utils';

type BoothsChartsProps = {
    booths: Booth[];
};

export function BoothsCharts({
    booths,
}: BoothsChartsProps) {
    const statusData = getStatusData(booths);
    const performanceData = getPerformanceData(booths);
    const areaTurnoutData = getAreaTurnoutData(booths);

    const hasBoothData = booths.length > 0;
    const hasTurnoutData = areaTurnoutData.some(item => item.value > 0);

    return (
        <section className="space-y-12">
            <section className="space-y-6">
                <SectionHeader
                    title="Booth Distribution Analysis"
                    description="Analyze booth status and performance distribution."
                    border="border-green-500"
                />

                <div className="grid gap-6 xl:grid-cols-2">
                    <ChartPanel title="Status Distribution">
                        {hasBoothData ? (
                            <BarChart data={statusData} />
                        ) : (
                            <EmptyChart
                                text="No Booth Data Available"
                                subtext="Add booth records or update filters to generate status distribution charts"
                                icon={BarChart3}
                            />
                        )}
                    </ChartPanel>

                    <ChartPanel title="Performance Distribution">
                        {hasBoothData ? (
                            <>
                                <div className="h-60">
                                    <PieChart data={performanceData} />
                                </div>

                                <LegendRow data={performanceData} />
                            </>
                        ) : (
                            <EmptyChart
                                text="No Booth Data Available"
                                subtext="Add booth records or update filters to generate performance distribution charts"
                                icon={ChartPie}
                            />
                        )}
                    </ChartPanel>
                </div>
            </section>

            <section className="space-y-6">
                <SectionHeader
                    title="Turnout by Area"
                    description="Compare average booth turnout across mapped campaign areas."
                    border="border-amber-500"
                />

                <Panel>
                    <div className="grid min-h-[24rem] items-center gap-6 xl:grid-cols-2">
                        <div className="flex min-h-[20rem] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 p-4">
                            {mapImage ? (
                                <img
                                    src={mapImage}
                                    alt="Booth area map"
                                    className="max-h-[22rem] w-full rounded-xl object-cover"
                                />
                            ) : (
                                <EmptyState
                                    text="No Map Image Added"
                                    subtext="Add a booth area map image to visualize turnout zones"
                                    icon={MapPinned}
                                />
                            )}
                        </div>

                        <ChartPanel title="Turnout by Area">
                            {hasBoothData && hasTurnoutData ? (
                                <>
                                    <div className="h-60">
                                        <PieChart data={areaTurnoutData} />
                                    </div>

                                    <LegendRow data={areaTurnoutData} />
                                </>
                            ) : (
                                <EmptyChart
                                    text="No Turnout Data Available"
                                    subtext="Add booth turnout records or update filters to generate area turnout charts"
                                    icon={ChartPie}
                                />
                            )}
                        </ChartPanel>
                    </div>
                </Panel>
            </section>
        </section>
    );
}

function getStatusData(booths: Booth[]) {
    return [
        {
            label: 'Active',
            value: booths.filter(booth => booth.status === 'Active').length,
            color: '',
            bgColor: 'bg-emerald-500',
            hoverColor: 'hover:bg-emerald-600',
        },
        {
            label: 'Critical',
            value: booths.filter(booth => booth.status === 'Critical').length,
            color: '',
            bgColor: 'bg-red-500',
            hoverColor: 'hover:bg-red-600',
        },
        {
            label: 'Watch',
            value: booths.filter(booth => booth.status === 'Watch').length,
            color: '',
            bgColor: 'bg-amber-500',
            hoverColor: 'hover:bg-amber-600',
        },
        {
            label: 'Pending',
            value: booths.filter(booth => booth.status === 'Pending').length,
            color: '',
            bgColor: 'bg-slate-400',
            hoverColor: 'hover:bg-slate-500',
        },
    ];
}

function getPerformanceData(booths: Booth[]) {
    return [
        {
            label: 'Strong',
            value: booths.filter(booth => booth.performance === 'Strong')
                .length,
            color: '#22C55E',
            bgColor: 'bg-emerald-500',
            hoverColor: 'hover:bg-emerald-600',
        },
        {
            label: 'Moderate',
            value: booths.filter(booth => booth.performance === 'Moderate')
                .length,
            color: '#2563EB',
            bgColor: 'bg-blue-600',
            hoverColor: 'hover:bg-blue-700',
        },
        {
            label: 'Weak',
            value: booths.filter(booth => booth.performance === 'Weak').length,
            color: '#EF4444',
            bgColor: 'bg-red-500',
            hoverColor: 'hover:bg-red-600',
        },
        {
            label: 'Unknown',
            value: booths.filter(booth => booth.performance === 'Unknown')
                .length,
            color: '#94a3b8',
            bgColor: 'bg-slate-400',
            hoverColor: 'hover:bg-slate-500',
        },
    ];
}

function getAreaTurnoutData(booths: Booth[]) {
    const areas = ['North', 'Central', 'South'];

    return areas.map(area => {
        const areaBooths = booths.filter(booth => booth.area === area);

        const averageTurnout =
            areaBooths.length > 0
                ? Math.round(
                      areaBooths.reduce(
                          (total, booth) => total + getTurnoutPercentage(booth),
                          0
                      ) / areaBooths.length
                  )
                : 0;

        return {
            label: area,
            value: averageTurnout,
            color:
                area === "North"
                    ? '#22C55E'
                    : area === "Central"
                        ? '#2563EB'
                        : '#F59E0B',
            bgColor:
                area === "North"
                    ? 'bg-green-500'
                    : area === "Central"
                        ? 'bg-blue-500'
                        : 'bg-amber-500',
            hoverColor:
                 area === "North"
                    ? 'bg-green-600'
                    : area === "Central"
                        ? 'bg-blue-600'
                        : 'bg-amber-600',
        };
    });
}
