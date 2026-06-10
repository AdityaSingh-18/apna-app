import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import {
    turnoutByRegionData,
    voterCategoryData,
} from '../../data/dashboardData';
import { DashboardBarChart } from './DashboardCharts';
import { DashboardPanel } from './DashboardPanel';
import { DashboardTitle } from './DashboardTitle';

export function VoterAnalytics() {
    return (
        <section className="space-y-7">
            <DashboardTitle
                eyebrow="Voter Intelligence"
                title="Voter category and regional turnout"
                description="Understand voter distribution by category and compare regional turnout performance from latest records."
                action={
                    <Link
                        to="/voters"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors group-hover:bg-blue-700"
                    >
                        View Voters
                        <ArrowRight size={16} strokeWidth={2.5} className="group-hover:translate-x-1 duration-300" />
                    </Link>
                }
            />

            <div className="grid gap-7 xl:grid-cols-2">
                <DashboardPanel
                    title="Voter Category Distribution"
                    description="Count of voters grouped by category."
                >
                    <div className="h-80">
                        <DashboardBarChart
                            data={voterCategoryData}
                            valueLabel="Voters"
                        />
                    </div>
                </DashboardPanel>

                <DashboardPanel
                    title="Turnout by Region"
                    description="Regional turnout percentage from active booth records."
                >
                    <div className="h-80">
                        <DashboardBarChart
                            data={turnoutByRegionData}
                            valueLabel="Turnout"
                            valueSuffix="%"
                        />
                    </div>
                </DashboardPanel>
            </div>
        </section>
    );
}
