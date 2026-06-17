export type VoterGender = 'M' | 'F';
export type VoterCategory = 'GEN' | 'OBC' | 'SC' | 'ST';

export type Voter = {
    id?: number;
    name: string;
    age: number;
    gender: VoterGender;
    contact: string;
    address: string;
    category: VoterCategory;
};

export type GenderFilter = 'All' | VoterGender;
export type CategoryFilter = 'All' | VoterCategory;

export type VoterFormModalState = {
    mode: 'add' | 'edit';
    voter?: Voter;
} | null;

export type VoterFilters = {
    search?: string;

    gender?: GenderFilter;
    category?: CategoryFilter;

    minAge?: number;
    maxAge?: number;
};

export type GetVotersParams = VoterFilters & {
    page?: number;
    pageSize?: number;
};