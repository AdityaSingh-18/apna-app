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

    userId?: number;
};

export type GetVotersParams = VoterFilters & {
    page?: number;
    pageSize?: number;
};

export type UploadVoterPreview = {
    name: string;
    age: number;
    gender: VoterGender;
    contact: string;
    address: string;
    category: VoterCategory;
};

export type InvalidUploadVoter = {
    row: number;
    errors: string[];
    data: Partial<UploadVoterPreview>;
};

export type VoterUploadPreview = {
    total: number;
    validCount: number;
    invalidCount: number;
    duplicateCount: number;
    uploadableCount: number;

    invalid: InvalidUploadVoter[];
    duplicates: UploadVoterPreview[];
    uploadable: UploadVoterPreview[];
};

export type VoterUploadPreviewResponse = {
    success: boolean;
    result: VoterUploadPreview;
};
