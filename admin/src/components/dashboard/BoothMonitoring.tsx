import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import {
    boothPerformanceData,
    boothStatusData,
    criticalBoothsData,
} from '../../data/dashboardData';
import { DashboardBarChart } from './DashboardCharts';
import { DashboardBadge } from './DashboardBadge';
import { DashboardPanel } from './DashboardPanel';
import { DashboardTitle } from './DashboardTitle';

export function BoothMonitoring() {
    return (
        <section className="space-y-7">
            <DashboardTitle
                eyebrow="Booth Operations"
                title="Booth status, performance and critical watchlist"
                description="Track booth health, performance levels and locations that need urgent field follow-up."
                action={
                    <Link
                        to="/booths"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors group-hover:bg-blue-700"
                    >
                        View Booths
                        <ArrowRight size={16} strokeWidth={2.5} className="group-hover:translate-x-1 duration-300" />
                    </Link>
                }
            />

            <div className="grid gap-6 xl:grid-cols-2">
                <DashboardPanel
                    title="Booth Status"
                    description="Current operational status across tracked booths."
                >
                    <div className="h-80">
                        <DashboardBarChart
                            data={boothStatusData}
                            valueLabel="Booths"
                            valueSuffix="%"
                        />
                    </div>
                </DashboardPanel>

                <DashboardPanel
                    title="Booth Performance"
                    description="Strength classification across active booths."
                >
                    <div className="h-80">
                        <DashboardBarChart
                            data={boothPerformanceData}
                            valueLabel="Performance"
                            valueSuffix="%"
                        />
                    </div>
                </DashboardPanel>
            </div>

            <DashboardPanel
                title="Critical Booths"
                description="Booths that need priority action from field teams."
                action={
                    <Link
                        to="/booths"
                        className="text-sm font-bold text-blue-600 hover:text-blue-700"
                    >
                        View all booths
                    </Link>
                }
            >
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] table-fixed text-left">
                        <colgroup>
                            <col className="w-[16%]" />
                            <col className="w-[48%]" />
                            <col className="w-[16%]" />
                            <col className="w-[20%]" />
                        </colgroup>

                        <thead className="bg-slate-50 text-[11px] font-black uppercase tracking-[0.18em] text-slate-500">
                            <tr>
                                <th className="px-5 py-4">Booth</th>
                                <th className="px-5 py-4">Location</th>
                                <th className="px-5 py-4">Turnout</th>
                                <th className="px-5 py-4 text-right">Status</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-slate-100 text-sm">
                            {criticalBoothsData.map(item => (
                                <tr
                                    key={item.booth}
                                    className="hover:bg-slate-50"
                                >
                                    <td className="px-5 py-5 font-black text-slate-950">
                                        {item.booth}
                                    </td>

                                    <td className="px-5 py-5 font-medium text-slate-600">
                                        {item.location}
                                    </td>

                                    <td className="px-5 py-5 font-bold text-slate-900">
                                        {item.turnout}
                                    </td>

                                    <td className="px-5 py-5 text-right">
                                        <DashboardBadge
                                            label={item.status}
                                            tone={item.status === 'Critical' ? 'red' : 'slate'}
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </DashboardPanel>
        </section>
    );
}
