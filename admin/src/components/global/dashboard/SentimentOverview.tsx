import { useNavigate } from "react-router-dom";

import { SectionHeader } from "../../ui/SectionHeader";
import { NavigateButton } from "../../ui/NavigateButton";
import { Panel } from "../../ui/Panel";
import { Badge } from "../../ui/Badge";
import { ChartPanel } from "../../ui/ChartPanel";
import { PieChart } from "../../charts/PieChart";
import { LegendRow } from "../../charts/LegendRow";
import { EmptyState } from "../../ui/EmptyState";
import { EmptyChart } from "../../ui/EmptyChart";

import { BarChart3 } from "lucide-react";

import type { ChartData } from "@/types/index";

type SentimentOverviewProps = {
    sentimentData: ChartData[];
    trendingTopicsData: any[];
};

export const SentimentOverview = ({
    sentimentData,
    trendingTopicsData,
}: SentimentOverviewProps) => {
    const navigate = useNavigate();

    const hasSentiment = sentimentData.some((item) => item.value > 0);
    const hasTopics = trendingTopicsData.length > 0;

    return (
        <section>
            <SectionHeader
                title="Sentiment topics and sentiment breakdown"
                description="Monitor active public conversation, mood score and sentiment type distribution."
                border="border-pink-500"
                action={
                    <NavigateButton
                        navigateTo={() => navigate("/sentiments")}
                        text="View Sentiments"
                    />
                }
            />

            <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
                <Panel
                    title="Trending Sentiment Topics"
                    description="Top topics currently shaping public conversation."
                    action={
                        <button
                            onClick={() => navigate("/sentiments")}
                            className="text-blue-600 hover:text-blue-700 cursor-pointer"
                        >
                            <span className="text-sm font-bold">
                                View all topics
                            </span>
                        </button>
                    }
                >
                    {!hasTopics ? (
                        <EmptyState
                            text="No Trending Topics"
                            subtext="Topics will appear when sentiment data is available."
                            icon={BarChart3}
                        />
                    ) : (
                        <div className="divide-y divide-slate-100 rounded-2xl border border-slate-100">
                            {trendingTopicsData.map((item) => (
                                <div
                                    key={item.title}
                                    className="flex items-center justify-between gap-4 px-5 py-5 hover:bg-slate-50"
                                >
                                    <div className="min-w-0">
                                        <p className="truncate font-bold text-slate-950">
                                            {item.title}
                                        </p>

                                        <div className="mt-2">
                                            <Badge
                                                label={item.type}
                                                tone={
                                                    item.type === "Positive"
                                                        ? "green"
                                                        : item.type ===
                                                            "Negative"
                                                          ? "red"
                                                          : "amber"
                                                }
                                            />
                                        </div>
                                    </div>

                                    <span
                                        className={[
                                            "shrink-0 text-2xl font-black",
                                            item.type === "Positive"
                                                ? "text-green-500"
                                                : item.type === "Negative"
                                                  ? "text-red-500"
                                                  : "text-amber-500",
                                        ].join(" ")}
                                    >
                                        {item.value}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </Panel>

                <ChartPanel title="Sentiment Breakdown">
                    {hasSentiment ? (
                        <>
                            <div className="h-60">
                                <PieChart data={sentimentData} />
                            </div>
                            <LegendRow data={sentimentData} />
                        </>
                    ) : (
                        <EmptyChart
                            text="No Sentiment Data"
                            subtext="Sentiment breakdown will appear once data is collected."
                            icon={BarChart3}
                        />
                    )}
                </ChartPanel>
            </div>
        </section>
    );
};
