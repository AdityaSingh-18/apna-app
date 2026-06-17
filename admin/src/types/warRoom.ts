export type IssueStatus = 'High' | 'Medium' | 'Low';

export type MajorIssue = {
    id?: number;
    title: string;
    description: string;
    percentage: number;
    mentions: number;
    status: IssueStatus;
};

export type StrategyPriority = 'High' | 'Medium' | 'Low';
export type StrategyStatus = 'Active' | 'Pending' | 'Completed';

export type KeyStrategy = {
    id?: number;
    title: string;
    description: string;
    progress: number;
    priority: StrategyPriority;
    status: StrategyStatus;
};

export type WarRoomFormModalState = | {
    type: 'issue';
    mode: 'add' | 'edit';
    item?: MajorIssue;
} | {
    type: 'strategy';
    mode: 'add' | 'edit';
    item?: KeyStrategy;
} | null;
