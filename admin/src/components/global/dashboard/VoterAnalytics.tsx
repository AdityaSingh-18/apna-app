import { useNavigate } from 'react-router-dom';
import { BarChart3 } from 'lucide-react';

import { SectionHeader } from '../../ui/SectionHeader';
import { NavigateButton } from '../../ui/NavigateButton';
import { ChartPanel } from '../../ui/ChartPanel';
import { BarChart } from '../../charts/BarChart';
import { EmptyChart } from '../../ui/EmptyChart';

import type { ChartData } from '@/types';

type VoterAnalyticsProps = {
    votersCategoryData: ChartData[];
    turnoutByRegionData: ChartData[];
};

export const VoterAnalytics = ({
    votersCategoryData,
    turnoutByRegionData,
}: VoterAnalyticsProps) => {
    const navigate = useNavigate();

    const hasCategoryData = votersCategoryData.some(
        item => item.value > 0,
    );

    const hasTurnoutData = turnoutByRegionData.some(
        item => item.value > 0,
    );

    return (
        <section>
            <SectionHeader
                title="Voters Analytics"
                description="Understand voter distribution by category and compare regional turnout performance from latest records."
                border="border-blue-500"
                action={
                    <NavigateButton
                        navigateTo={() => navigate('/voters')}
                        text="View Voters"
                    />
                }
            />

            <div className="grid gap-6 xl:grid-cols-2">
                <ChartPanel title="Voter Category Distribution">
                    {hasCategoryData ? (
                        <BarChart data={votersCategoryData} />
                    ) : (
                        <EmptyChart
                            text="No Voter Data Available"
                            subtext="Add voter records to generate category distribution analytics."
                            icon={BarChart3}
                        />
                    )}
                </ChartPanel>

                <ChartPanel title="Turnout by Region">
                    {hasTurnoutData ? (
                        <BarChart data={turnoutByRegionData} />
                    ) : (
                        <EmptyChart
                            text="No Turnout Data Available"
                            subtext="Add booth turnout records to generate regional turnout analytics."
                            icon={BarChart3}
                        />
                    )}
                </ChartPanel>
            </div>
        </section>
    );
};
