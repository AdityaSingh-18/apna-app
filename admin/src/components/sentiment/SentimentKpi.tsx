import {
    Activity,
    MessageCircle,
    SmilePlus,
    TrendingDown,
    TrendingUp,
} from "lucide-react";
import { StatCard } from "@/components/ui/StatCard";
import type { SentimentOverview, SentimentTopic } from "@/types/sentiment";

type SentimentKpisProps = {
    overview: SentimentOverview;
    topics: SentimentTopic[];
};

export function SentimentKpi({ overview, topics }: SentimentKpisProps) {
    const trendingCount = topics.filter(
        (topic) => topic.status === "Trending",
    ).length;
    const negativeCount = topics.filter(
        (topic) => topic.sentimentType === "Negative",
    ).length;

    return (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <StatCard
                title="Overall Mood"
                value={`${overview.overallMood}%`}
                subtext="Current mood score"
                icon={Activity}
                iconClassName="text-blue-600"
            />
            <StatCard
                title="Positive"
                value={`${overview.positivePercentage}%`}
                subtext="Positive sentiment share"
                icon={SmilePlus}
                iconClassName="text-emerald-600"
            />
            <StatCard
                title="Negative"
                value={`${overview.negativePercentage}%`}
                subtext="Negative sentiment share"
                icon={TrendingDown}
                iconClassName="text-red-600"
            />
            <StatCard
                title="Trending Topics"
                value={String(trendingCount)}
                subtext="Topics currently trending"
                icon={TrendingUp}
                iconClassName="text-amber-600"
            />
            <StatCard
                title="Risk Topics"
                value={String(negativeCount)}
                subtext="Negative topic count"
                icon={MessageCircle}
                iconClassName="text-slate-900"
            />
        </section>
    );
}
