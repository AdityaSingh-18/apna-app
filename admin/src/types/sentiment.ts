export type SentimentType = "Positive" | "Neutral" | "Negative";
export type TopicStatus = "Trending" | "Inactive";

export type SentimentOverview = {
    overallMood: number;
    weeklyChange: number;
    positivePercentage: number;
    neutralPercentage: number;
    negativePercentage: number;
};

export type SentimentTopic = {
    id: number;
    title: string;
    description: string;
    sentimentType: SentimentType;
    percentage: number;
    source: string;
    status: TopicStatus;
};

export type SentimentTypeFilter = "All" | SentimentType;
export type TopicStatusFilter = "All" | TopicStatus;

export type SentimentFormModalState =
    | {
          type: "overview";
      }
    | {
          type: "topic";
          mode: "add" | "edit";
          topic?: SentimentTopic;
      }
    | null;

export type SentimentDeleteModalState = {
    id: number;
    title: string;
} | null;
