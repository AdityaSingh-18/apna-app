export type BoothPerformance = 'Strong' | 'Moderate' | 'Weak' | 'Unknown';
export type BoothStatus = 'Active' | 'Critical' | 'Watch' | 'Pending';
export type BoothRegion = 'Central' | 'North' | 'South' | 'East' | 'West';

export type Booth = {
    id: number;
    boothNumber: string;
    location: string;
    region: BoothRegion;
    totalVoters: number;
    votedCount: number;
    turnout:number;
    performance: BoothPerformance;
    status: BoothStatus;
};

export type PerformanceFilter = 'All' | BoothPerformance;
export type StatusFilter = 'All' | BoothStatus;

export type BoothFormModalState = {
    mode: 'add' | 'edit';
    booth?: Booth;
} | null;

export type BoothFilters = {
    search?: string;

    performance?: PerformanceFilter;
    status?: StatusFilter;

    minTurnout?: number;
    maxTurnout?: number;

    userId?: number;
};

export type GetBoothsParams = BoothFilters & {
    page?: number;
    pageSize?: number;
};