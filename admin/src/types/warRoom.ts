export type CandidateProfile = {
    name: string;
    role: string;
    location: string;
    age: string;
    experience: string;
    type: string;
};

export type SocialTrend = 'up' | 'down';

export type SocialAnalytics = {
    id: number;
    platform: string;
    textColor: string;
    bgColor: string;
    followers: number;
    weeklyChange: number;
    trend: SocialTrend;
};

export type VoteRegion = {
    id: number;
    region: string;
    totalVoters: number;
    candidatePercentage: number;
    oppositionPercentage: number;
};

export type IssueStatus = 'High' | 'Medium' | 'Low';

export type MajorIssue = {
    id: number;
    title: string;
    description: string;
    percentage: number;
    mentions: string;
    status: IssueStatus;
};

export type StrategyPriority = 'High' | 'Medium' | 'Low';
export type StrategyStatus = 'Active' | 'Pending' | 'Completed';

export type KeyStrategy = {
    id: number;
    title: string;
    description: string;
    progress: number;
    priority: StrategyPriority;
    status: StrategyStatus;
};

export type WarRoomFormModalState =
    | {
          type: 'profile';
      }
    | {
          type: 'social';
          mode: 'add' | 'edit';
          item?: SocialAnalytics;
      }
    | {
          type: 'issue';
          mode: 'add' | 'edit';
          item?: MajorIssue;
      }
    | {
          type: 'strategy';
          mode: 'add' | 'edit';
          item?: KeyStrategy;
      }
    | null;

export type WarRoomDeleteModalState =
    | {
          entity: 'social' | 'issue' | 'strategy';
          id: number;
          title: string;
      }
    | null;
