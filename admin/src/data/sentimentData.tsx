import type { SentimentOverview, SentimentTopic } from "../types/sentiment";

export const sentimentOverview: SentimentOverview = {
    overallMood: 75,
    weeklyChange: 6,
    positivePercentage: 62,
    neutralPercentage: 25,
    negativePercentage: 13,
};

export const sentimentTopics: SentimentTopic[] = [
    {
        id: 1,
        title: "Youth Employment Promises",
        description:
            "Positive response from young voters around local employment plans.",
        sentimentType: "Positive",
        percentage: 85,
        source: "Instagram",
        status: "Trending",
    },
    {
        id: 2,
        title: "Water Crisis Solutions",
        description:
            "Mixed public discussion around drinking water and summer shortage response.",
        sentimentType: "Neutral",
        percentage: 58,
        source: "Facebook",
        status: "Trending",
    },
    {
        id: 3,
        title: "Opposition Allegations",
        description:
            "Negative discussion around recent allegations and local criticism.",
        sentimentType: "Negative",
        percentage: 65,
        source: "X",
        status: "Trending",
    },
    {
        id: 4,
        title: "Booth Volunteer Activity",
        description:
            "Positive mentions for booth workers and local field coordination.",
        sentimentType: "Positive",
        percentage: 72,
        source: "WhatsApp",
        status: "Trending",
    },
    {
        id: 5,
        title: "Healthcare Facility Demand",
        description:
            "Neutral to negative discussion around primary healthcare access.",
        sentimentType: "Neutral",
        percentage: 49,
        source: "Facebook",
        status: "Inactive",
    },
    {
        id: 6,
        title: "Road Repair Delay",
        description:
            "Negative voter sentiment around pending local road repair work.",
        sentimentType: "Negative",
        percentage: 57,
        source: "X",
        status: "Inactive",
    },
    {
        id: 7,
        title: "Candidate Public Meeting",
        description:
            "Positive comments after local public meeting and direct voter interaction.",
        sentimentType: "Positive",
        percentage: 79,
        source: "YouTube",
        status: "Trending",
    },
    {
        id: 8,
        title: "Farmer Support Discussion",
        description:
            "Moderate discussion around farmer support and irrigation promises.",
        sentimentType: "Neutral",
        percentage: 53,
        source: "Facebook",
        status: "Trending",
    },
];
