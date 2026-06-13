import { useNavigate } from 'react-router-dom';

import { SectionHeader } from '../ui/SectionHeader';
import { NavigateButton } from '../ui/NavigateButton';
import { Panel } from '../ui/Panel';
import { MetricProgressList } from './MetricProgressList';

import {
    issueSeverityData,
    strategyProgressData,
} from '@/data/dashboardData';

export const IssuesAndStrategies = () => {
    const navigate = useNavigate();

    return (
        <section>
            <SectionHeader
                title="Major issues and key strategy progress"
                description="Compare top public issues with campaign strategy progress and see what needs stronger action."
                border="border-amber-500"
                action={
                    <NavigateButton navigateTo={() => navigate("/war-room")} text="Open War Room" />
                }
            />

            <div className="grid gap-6 xl:grid-cols-2">
                <Panel
                    title="Major Issues"
                    description="Issue severity from active field and sentiment data."
                >
                    <MetricProgressList data={issueSeverityData} />
                </Panel>

                <Panel
                    title="Key Strategies"
                    description="Progress score for current campaign strategy focus."
                >
                    <MetricProgressList data={strategyProgressData} />
                </Panel>
            </div>
        </section>
    );
}
