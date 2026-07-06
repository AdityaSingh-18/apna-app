import { useNavigate } from 'react-router-dom';
import { AlertTriangle } from 'lucide-react';

import { SectionHeader } from '../../ui/SectionHeader';
import { NavigateButton } from '../../ui/NavigateButton';
import { Panel } from '../../ui/Panel';
import { MetricProgressList } from './MetricProgressList';
import type { MetricItem } from '@/types/dashboard';
import { EmptyState } from '../../ui/EmptyState';

type Props = {
    issues: MetricItem[];
    strategies: MetricItem[];
};

export const IssuesAndStrategies = ({
    issues,
    strategies,
}: Props) => {
    const navigate = useNavigate();

    return (
        <section>
            <SectionHeader
                title="Major issues and key strategy progress"
                description="Compare top public issues with campaign strategy progress and see what needs stronger action."
                border="border-amber-500"
                action={
                    <NavigateButton
                        navigateTo={() => navigate('/war-room')}
                        text="Open War Room"
                    />
                }
            />

            <div className="grid gap-6 xl:grid-cols-2 min-h-100">
                <Panel
                    title="Major Issues"
                    description="Issue severity from active field and sentiment data."
                >
                    {issues.length > 0 ? (
                        <MetricProgressList data={issues} />
                    ) : (
                        <EmptyState
                            text="No Issues Available"
                            subtext="Add issues to view severity rankings."
                            icon={AlertTriangle}
                        />
                    )}
                </Panel>

                <Panel
                    title="Key Strategies"
                    description="Progress score for current campaign strategy focus."
                >
                    {strategies.length > 0 ? (
                        <MetricProgressList data={strategies} />
                    ) : (
                        <EmptyState
                            text="No Strategies Available"
                            subtext="Add strategies to view progress rankings."
                            icon={AlertTriangle}
                        />
                    )}
                </Panel>
            </div>
        </section>
    );
};
