import { useNavigate } from 'react-router-dom';

import { SectionHeader } from '../ui/SectionHeader';
import { NavigateButton } from '../ui/NavigateButton';
import { ChartPanel } from '../ui/ChartPanel';
import { BarChart } from '../charts/BarChart';

import {
    turnoutByRegionData,
    voterCategoryData,
} from '@/data/dashboardData';

export const VoterAnalytics = () => {
    const navigate = useNavigate();

    return (
        <section>
            <SectionHeader
                title="Voters Analytics"
                description="Understand voter distribution by category and compare regional turnout performance from latest records."
                border="border-blue-500"
                action={
                    <NavigateButton navigateTo={() => navigate("/voters")} text="View Voters" />
                }
            />

            <div className="grid gap-6 xl:grid-cols-2">
                <ChartPanel title="Voter Category Distribution">
                    <BarChart data={voterCategoryData} />
                </ChartPanel>

                <ChartPanel title="Turnout by Region">
                    <BarChart data={turnoutByRegionData} />
                </ChartPanel>
            </div>
        </section>
    );
}
