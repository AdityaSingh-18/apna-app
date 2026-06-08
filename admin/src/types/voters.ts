export type VoterGender = 'M' | 'F';

export type VoterCategory = 'GEN' | 'OBC' | 'SC' | 'ST';

export type Voter = {
    id: number;
    name: string;
    age: number;
    gender: VoterGender;
    contact: string;
    address: string;
    category: VoterCategory;
    boothNumber: string;
};

export type GenderFilter = 'All' | VoterGender;

export type CategoryFilter = 'All' | VoterCategory;

export type VoterFormModalState =
    | {
          mode: 'add' | 'edit';
          voter?: Voter;
      }
    | null;

export type VoterDeleteModalState =
    | {
          id: number;
          name: string;
      }
    | null;
