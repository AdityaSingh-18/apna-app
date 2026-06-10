import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import {
    sentimentBreakdownData,
    trendingTopicsData,
} from '../../data/dashboardData';
import { DashboardPieChart, LegendRow } from './DashboardCharts';
import { DashboardBadge } from './DashboardBadge';
import { DashboardPanel } from './DashboardPanel';
import { DashboardTitle } from './DashboardTitle';

export function SentimentOverview() {
    return (
        <section className="space-y-7">
            <DashboardTitle
                eyebrow="Public Mood"
                title="Sentiment topics and sentiment breakdown"
                description="Monitor active public conversation, mood score and sentiment type distribution."
                action={
                    <Link
                        to="/sentiment"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white transition-colors group-hover:bg-blue-700"
                    >
                        View Sentiment
                        <ArrowRight size={16} strokeWidth={2.5} className="group-hover:translate-x-1 duration-300" />
                    </Link>
                }
            />

            <div className="grid gap-7 xl:grid-cols-[1.25fr_0.75fr]">
                <DashboardPanel
                    title="Trending Sentiment Topics"
                    description="Top topics currently shaping public conversation."
                    action={
                        <Link
                            to="/sentiment"
                            className="text-sm font-bold text-blue-600 hover:text-blue-700"
                        >
                            View all topics
                        </Link>
                    }
                >
                    <div className="divide-y divide-slate-100 rounded-2xl border border-slate-100">
                        {trendingTopicsData.map(item => (
                            <div
                                key={item.title}
                                className="flex items-center justify-between gap-4 px-5 py-5 hover:bg-slate-50"
                            >
                                <div className="min-w-0">
                                    <p className="truncate font-bold text-slate-950">
                                        {item.title}
                                    </p>

                                    <div className="mt-2">
                                        <DashboardBadge
                                            label={item.type}
                                            tone={
                                                item.type === 'Positive'
                                                    ? 'green'
                                                    : item.type === 'Negative'
                                                      ? 'red'
                                                      : 'slate'
                                            }
                                        />
                                    </div>
                                </div>

                                <span
                                    className={[
                                        'shrink-0 text-2xl font-black',
                                        item.type === 'Positive'
                                            ? 'text-emerald-600'
                                            : item.type === 'Negative'
                                              ? 'text-red-600'
                                              : 'text-slate-600',
                                    ].join(' ')}
                                >
                                    {item.value}
                                </span>
                            </div>
                        ))}
                    </div>
                </DashboardPanel>

                <DashboardPanel
                    title="Sentiment Breakdown"
                    description="Public mood split by sentiment type."
                >
                    <div className="h-72">
                        <DashboardPieChart data={sentimentBreakdownData} />
                    </div>

                    <div className="mt-6 space-y-3">
                        {sentimentBreakdownData.map(item => (
                            <LegendRow
                                key={item.label}
                                label={item.label}
                                value={`${item.value}%`}
                                dotClassName={item.bgColor}
                            />
                        ))}
                    </div>
                </DashboardPanel>
            </div>
        </section>
    );
}
