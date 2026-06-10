import type {
    CategoryFilter,
    GenderFilter,
    Voter,
} from '../../types/voters';

import { VotersAction } from './VotersAction';
import { VotersDataTable } from './VotersDataTable';

type VotersTableProps = {
    voters: Voter[];
    currentPage: number;
    totalPages: number;
    totalRecords: number;

    searchQuery: string;
    genderFilter: GenderFilter;
    categoryFilter: CategoryFilter;
    minAge: string;
    maxAge: string;

    onSearchChange: (value: string) => void;
    onGenderChange: (value: GenderFilter) => void;
    onCategoryChange: (value: CategoryFilter) => void;
    onMinAgeChange: (value: string) => void;
    onMaxAgeChange: (value: string) => void;
    onClearFilters: () => void;

    onAddVoter: () => void;
    onUploadXls: () => void;
    onPageChange: (page: number) => void;
    onPreviousPage: () => void;
    onNextPage: () => void;
    onEdit: (voter: Voter) => void;
    onDelete: (voter: Voter) => void;
};

export function VotersTable({
    voters,
    currentPage,
    totalPages,
    totalRecords,

    searchQuery,
    genderFilter,
    categoryFilter,
    minAge,
    maxAge,

    onSearchChange,
    onGenderChange,
    onCategoryChange,
    onMinAgeChange,
    onMaxAgeChange,
    onClearFilters,

    onAddVoter,
    onUploadXls,
    onPageChange,
    onPreviousPage,
    onNextPage,
    onEdit,
    onDelete,
}: VotersTableProps) {
    return (
        <div className="min-w-0 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <VotersAction
                currentPage={currentPage}
                totalPages={totalPages}
                totalRecords={totalRecords}
                searchQuery={searchQuery}
                genderFilter={genderFilter}
                categoryFilter={categoryFilter}
                minAge={minAge}
                maxAge={maxAge}
                onSearchChange={onSearchChange}
                onGenderChange={onGenderChange}
                onCategoryChange={onCategoryChange}
                onMinAgeChange={onMinAgeChange}
                onMaxAgeChange={onMaxAgeChange}
                onClearFilters={onClearFilters}
                onAddVoter={onAddVoter}
                onUploadXls={onUploadXls}
                onPageChange={onPageChange}
                onPreviousPage={onPreviousPage}
                onNextPage={onNextPage}
            />

            <VotersDataTable
                voters={voters}
                currentPage={currentPage}
                totalPages={totalPages}
                onPreviousPage={onPreviousPage}
                onNextPage={onNextPage}
                onPageChange={onPageChange}
                onEdit={onEdit}
                onDelete={onDelete}
            />
        </div>
    );
}
