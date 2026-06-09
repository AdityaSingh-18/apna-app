import type {
    CandidateProfile,
    KeyStrategy,
    MajorIssue,
    SocialAnalytics,
    VoteRegion,
} from '@/types/warRoom';

export const candidateProfile: CandidateProfile = {
    name: 'Ravindra Singh Bhati',
    role: 'MLA',
    location: 'Sheo',
    age: '26',
    experience: '1st Time MLA',
    type: 'Independent',
};

export const socialAnalytics: SocialAnalytics[] = [
    {
        id: 1,
        platform: 'Facebook',
        textColor: 'text-blue-600',
        bgColor: 'bg-blue-600',
        followers: 186000,
        weeklyChange: 8.4,
        trend: 'up',
    },
    {
        id: 2,
        platform: 'Instagram',
        textColor: 'text-pink-600',
        bgColor: 'bg-pink-500',
        followers: 124000,
        weeklyChange: 12.8,
        trend: 'up',
    },
    {
        id: 3,
        platform: 'YouTube',
        textColor: 'text-red-600',
        bgColor: 'bg-red-600',
        followers: 82000,
        weeklyChange: 4.2,
        trend: 'up',
    },
    {
        id: 4,
        platform: 'X',
        textColor: 'text-slate-900',
        bgColor: 'bg-slate-900',
        followers: 56000,
        weeklyChange: 2.1,
        trend: 'down',
    },
];

export const voteRegions: VoteRegion[] = [
    {
        id: 1,
        region: 'North',
        totalVoters: 8420,
        candidatePercentage: 68,
        oppositionPercentage: 32,
    },
    {
        id: 2,
        region: 'Central',
        totalVoters: 10210,
        candidatePercentage: 74,
        oppositionPercentage: 26,
    },
    {
        id: 3,
        region: 'South',
        totalVoters: 6220,
        candidatePercentage: 61,
        oppositionPercentage: 39,
    },
];

export const majorIssues: MajorIssue[] = [
    {
        id: 1,
        title: 'Water Scarcity',
        description: 'Drinking water shortage in rural areas during summer months.',
        percentage: 95,
        mentions: '12.4K mentions',
        status: 'High',
    },
    {
        id: 2,
        title: 'Youth Unemployment',
        description: 'Demand for local jobs and skill opportunities.',
        percentage: 82,
        mentions: '9.8K mentions',
        status: 'High',
    },
    {
        id: 3,
        title: 'Healthcare Infrastructure',
        description: 'Need for better primary health centers and emergency support.',
        percentage: 78,
        mentions: '7.6K mentions',
        status: 'Medium',
    },
];

export const keyStrategies: KeyStrategy[] = [
    {
        id: 1,
        title: 'Youth Outreach',
        description: 'Increase direct contact with first-time and young voters.',
        progress: 85,
        priority: 'High',
        status: 'Active',
    },
    {
        id: 2,
        title: 'Booth Strengthening',
        description: 'Improve booth-level volunteer coverage and reporting.',
        progress: 78,
        priority: 'High',
        status: 'Active',
    },
    {
        id: 3,
        title: 'Issue Response',
        description: 'Prepare response plan for top local issues.',
        progress: 72,
        priority: 'Medium',
        status: 'Pending',
    },
];
