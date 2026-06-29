export type User = {
    id: number;

    user_name: string;
    email: string;

    title: string | null;
    age: number | null;

    phone_number: string;

    experience_years: number;

    party: string |null;
    location: string |null;

    profile_image: string |null;

    is_active: boolean;

    created_at: string;
    updated_at: string;
};

export type UserSocialLinks = {
    facebook: string | null;
    instagram: string | null;
    youtube: string | null;
    twitter: string | null;
};

export type SocialAnalyticsType = {
    instagramFollowers: number;
    instagramGrowth: number;

    facebookFollowers: number;
    facebookGrowth: number;

    youtubeSubscribers: number;
    youtubeGrowth: number;

    twitterFollowers: number;
    twitterGrowth: number;
};

export type VoteDistributionItem = {
    label: string;
    value: number;
    percentage: number;
    color: string;
};

export type VoteDistributionData = {
    total: number;
    data: VoteDistributionItem[];
};

export type MajorIssue = {
    id: number;

    title: string;
    description: string;

    mentions: number;
    percentage: number;

    status: string | null;

    created_at: string;
    updated_at: string;
};

export type KeyStrategy = {
    id: number;

    title: string;
    description: string;

    progress: number;

    priority: string | null;
    status: string | null;

    created_at: string;
    updated_at: string;
};

export type Voter = {
    id: number;

    name: string;
    age: number;

    gender: string;

    contact: string;

    address: string;

    category: string;

    created_at: string;
    updated_at: string;
};

export type WarRoomResponse = {
    profile: User | null;

    socialLinks: UserSocialLinks;

    socialAnalytics: SocialAnalyticsType;

    voteDistribution: VoteDistributionData;

    majorIssues: MajorIssue[];

    keyStrategies: KeyStrategy[];

    recentVoters: Voter[];
};
