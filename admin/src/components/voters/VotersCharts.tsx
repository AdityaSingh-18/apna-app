import { 
    BarChart3, 
    ChartPie 
} from 'lucide-react';

import { ChartPanel } from '../ui/ChartPanel';
import { SectionHeader } from '../ui/SectionHeader';
import { BarChart } from '../charts/BarChart';
import { PieChart } from '../charts/PieChart';
import { LegendRow } from '../charts/LegendRow';
import { EmptyChart } from '../ui/EmptyChart';

import type { Voter } from '@/types/voters';

type VotersChartsProps = {
    voters: Voter[];
};

export const VotersCharts = ({
    voters,
}: VotersChartsProps) => {
    const categoryData = getCategoryData(voters);
    const ageGroupData = getAgeGroupData(voters);

    return (
        <section className="space-y-6" >
            <SectionHeader 
                title="Voter Distribution Analysis"
                description="Analyze voters based on category and age group distribution."
                border="border-amber-500"
            />
            
            <div className="grid gap-6 xl:grid-cols-2">
                <ChartPanel title="Category Distribution">
                    {voters.length > 0 
                        ?
                            <BarChart data={categoryData} />
                        :
                            <EmptyChart
                                text="No Voter Data Available"
                                subtext="Add voter records or update filters to generate category distribution charts"
                                icon={BarChart3}
                            />
                    }
                </ChartPanel>

                <ChartPanel title="Age Groups">
                    {voters.length > 0 ?
                        <>
                            <div className="h-60">
                                <PieChart data={ageGroupData} />
                            </div>
                            
                            <LegendRow data={ageGroupData} />
                        </>
                        :    
                            <EmptyChart
                                text="No Voter Data Available"
                                subtext="Add voter records or update filters to generate age group distribution charts"
                                icon={ChartPie}
                            />
                    }
                </ChartPanel>
            </div>
        </section>
    );
}

function getCategoryData(voters: Voter[]) {
    const categoryColors = {
        GEN: 'bg-blue-500',
        OBC: 'bg-green-500',
        SC: 'bg-amber-500',
        ST: 'bg-red-500',
    };

    const categoryHoverColors = {
        GEN: 'hover:bg-blue-600',
        OBC: 'hover:bg-green-600',
        SC: 'hover:bg-amber-600',
        ST: 'hover:bg-red-600',
    };

    return ['GEN', 'OBC', 'SC', 'ST'].map(category => ({
        label: category,
        value: voters.filter(voter => voter.category === category).length,
        color: "",
        bgColor: categoryColors[category],
        hoverColor: categoryHoverColors[category],
    }));
}

function getAgeGroupData(voters: Voter[]) {
    return [
        {
            label: '18-25',
            value: voters.filter(voter => voter.age >= 18 && voter.age <= 25).length,
            color: '#3b82f6',
            bgColor: 'bg-blue-500',
            hoverColor: 'hover:bg-blue-600',
        },
        {
            label: '26-40',
            value: voters.filter(voter => voter.age >= 26 && voter.age <= 40).length,
            color: '#22C55E',
            bgColor: 'bg-green-500',
            hoverColor: 'hover:bg-green-600',
        },
        {
            label: '41-60',
            value: voters.filter(voter => voter.age >= 41 && voter.age <= 60).length,
            color: '#f59e0b',
            bgColor: 'bg-amber-500',
            hoverColor: 'hover:bg-amber-600',
        },
        {
            label: '60+',
            value: voters.filter(voter => voter.age > 60).length,
            color: '#ef4444',
            bgColor: 'bg-red-500',
            hoverColor: 'hover:bg-red-600'
        },
    ];
}
