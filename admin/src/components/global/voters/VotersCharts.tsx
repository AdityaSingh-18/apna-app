import { 
    BarChart3, 
    ChartPie 
} from 'lucide-react';

import { ChartPanel } from '../../ui/ChartPanel';
import { SectionHeader } from '../../ui/SectionHeader';
import { BarChart } from '../../charts/BarChart';
import { PieChart } from '../../charts/PieChart';
import { LegendRow } from '../../charts/LegendRow';
import { EmptyChart } from '../../ui/EmptyChart';

import type { ChartData } from '@/types';

type VotersChartsProps = {
    categoryData: ChartData[];
    ageGroupData: ChartData[];
};

export const VotersCharts = ({
    categoryData,
    ageGroupData,
}: VotersChartsProps) => {

    const hasCategoryData = categoryData.some(
        item => item.value > 0,
    );

    const hasAgeGroupData = ageGroupData.some(
        item => item.value > 0,
    );

    return (
        <section className="space-y-6" >
            <SectionHeader 
                title="Voter Distribution Analysis"
                description="Analyze voters based on category and age group distribution."
                border="border-amber-500"
            />
            
            <div className="grid gap-6 xl:grid-cols-2">
                <ChartPanel title="Category Distribution">
                    {hasCategoryData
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
                    {hasAgeGroupData 
                        ?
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
