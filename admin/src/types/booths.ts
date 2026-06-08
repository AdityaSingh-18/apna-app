export type BoothPerformance = 'Strong' | 'Moderate' | 'Weak' | 'Unknown';

export type BoothStatus = 'Active' | 'Critical' | 'Watch' | 'Pending';

export type Booth = {
    id: number;
    boothNumber: string;
    location: string;
    area: string;
    totalVoters: number;
    votedCount: number;
    performance: BoothPerformance;
    status: BoothStatus;
};

export type PerformanceFilter = 'All' | BoothPerformance;

export type StatusFilter = 'All' | BoothStatus;

export type BoothFormModalState =
    | {
          mode: 'add' | 'edit';
          booth?: Booth;
      }
    | null;

export type BoothDeleteModalState =
    | {
          id: number;
          boothNumber: string;
      }
    | null;
