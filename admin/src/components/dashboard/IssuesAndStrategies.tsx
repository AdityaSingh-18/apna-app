import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import {
    issueSeverityData,
    strategyProgressData,
} from '../../data/dashboardData';
import { RankedProgressList } from './DashboardCharts';
import { DashboardPanel } from './DashboardPanel';
import { DashboardTitle } from './DashboardTitle';

export function IssuesAndStrategies() {
    return (
        <section className="space-y-7">
            <DashboardTitle
                eyebrow="War Room Priorities"
                title="Major issues and key strategy progress"
                description="Compare top public issues with campaign strategy progress and see what needs stronger action."
                action={
                    <Link
                        to="/war-room"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition-colors group-hover:bg-blue-700"
                    >
                        Open War Room
                        <ArrowRight size={16} strokeWidth={2.5} className="group-hover:translate-x-1 duration-300" />
                    </Link>
                }
            />

            <div className="grid gap-7 xl:grid-cols-2">
                <DashboardPanel
                    title="Major Issues"
                    description="Issue severity from active field and sentiment data."
                >
                    <RankedProgressList data={issueSeverityData} />
                </DashboardPanel>

                <DashboardPanel
                    title="Key Strategies"
                    description="Progress score for current campaign strategy focus."
                >
                    <RankedProgressList data={strategyProgressData} />
                </DashboardPanel>
            </div>
        </section>
    );
}
