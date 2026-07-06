import {
    BarChart3,
    ChartPie,
    MapPinned,
} from 'lucide-react';

import { SectionHeader } from '../../ui/SectionHeader';
import { Panel } from '../../ui/Panel';
import { ChartPanel } from '../../ui/ChartPanel';
import { BarChart } from '../../charts/BarChart';
import { PieChart } from '../../charts/PieChart';
import { LegendRow } from '../../charts/LegendRow';
import { EmptyState } from '../../ui/EmptyState';
import { EmptyChart } from '../../ui/EmptyChart';

import mapImage from '@/assets/map.png';

import type { ChartData } from '@/types';

type BoothsChartsProps = {
    statusData: ChartData[];
    performanceData: ChartData[];
    regionTurnoutData: ChartData[];
};

export function BoothsCharts({
    statusData,
    performanceData,
    regionTurnoutData,
}: BoothsChartsProps) {

    const hasStatusData = statusData.some(item => item.value > 0);
    const hasPerformanceData = performanceData.some(item => item.value > 0);
    const hasRegionTurnoutData = regionTurnoutData.some(item => item.value > 0);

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
                        {hasStatusData ? (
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
                        {hasPerformanceData ? (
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
                    title="Turnout by Region"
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

                        <ChartPanel title="Turnout by Region">
                            {hasRegionTurnoutData ? (
                                <BarChart data={regionTurnoutData} />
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
