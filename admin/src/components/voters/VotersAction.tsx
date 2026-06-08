
import { useEffect, useRef, useState } from 'react';
import {
    Check,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Upload,
    Plus,
    Search,
} from 'lucide-react';

import type {
    CategoryFilter,
    GenderFilter,
} from '../../types/voters';

type VotersTableControlsProps = {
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
    onPreviousPage: () => void;
    onNextPage: () => void;
};

const genderOptions: GenderFilter[] = ['All', 'M', 'F'];

const categoryOptions: CategoryFilter[] = [
    'All',
    'GEN',
    'OBC',
    'SC',
    'ST',
];

export function VotersAction({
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
    onPreviousPage,
    onNextPage,
}: VotersTableControlsProps) {
    const hasFilters =
        genderFilter !== 'All' ||
        categoryFilter !== 'All' ||
        Boolean(minAge || maxAge);

    return (
        <div className="border-b border-slate-200 px-6 py-4">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                    <h2 className="text-2xl font-semibold tracking-tight text-gray-600">
                        Voter Records
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        Search, filter, add and manage voter records.
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">
                    <button
                        type="button"
                        onClick={onUploadXls}
                        className="inline-flex items-center gap-1 text-white font-semibold px-2 py-1.5 bg-green-600 hover:bg-green-700 rounded-md cursor-pointer shadow-sm shadow-slate-300 transition-colors"
                    >
                        <Upload
                            size={16}
                            strokeWidth={2.5}
                        />
                        <span className="font-semibold text-[15px]">Upload XLS</span>
                    </button>

                    <button
                        type="button"
                        onClick={onAddVoter}
                        className="inline-flex items-center gap-1 text-white font-semibold px-2 py-1.5 bg-blue-600 hover:bg-blue-700 rounded-md cursor-pointer shadow-sm shadow-slate-300 transition-colors"
                    >
                        <Plus
                            size={16}
                            strokeWidth={3}
                        />
                        <span className="font-semibold text-[15px]">Add Voter</span>
                    </button>
                </div>
            </div>

            <div className="mt-5 grid gap-4 lg:grid-cols-[2fr_0.7fr_0.7fr_0.5fr_0.5fr]">
                <label className="block">
                    <span className="px-2 text-xs font-bold text-slate-600 uppercase tracking-tight">
                        Search
                    </span>

                    <div className="mt-1 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 focus-within:ring-2 focus-within:ring-blue-500">
                        <Search
                            size={16}
                            className="text-slate-400"
                            strokeWidth={2.4}
                        />

                        <input
                            value={searchQuery}
                            onChange={event =>
                                onSearchChange(event.target.value)
                            }
                            placeholder="Name, contact, address, category or booth"
                            className="h-10 min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                        />
                    </div>
                </label>

                <FilterSelect
                    label="Gender"
                    value={genderFilter}
                    options={genderOptions}
                    onChange={value => onGenderChange(value as GenderFilter)}
                />

                <FilterSelect
                    label="Category"
                    value={categoryFilter}
                    options={categoryOptions}
                    onChange={value =>
                        onCategoryChange(value as CategoryFilter)
                    }
                />

                <FilterInput
                    label="Min Age"
                    value={minAge}
                    placeholder="18"
                    onChange={onMinAgeChange}
                />

                <FilterInput
                    label="Max Age"
                    value={maxAge}
                    placeholder="100"
                    onChange={onMaxAgeChange}
                />
            </div>

            <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm font-semibold text-slate-700">
                    {totalRecords} records found
                </p>

                <div className="flex flex-wrap items-center gap-3">
                    {hasFilters ? (
                        <button
                            type="button"
                            onClick={onClearFilters}
                            className="text-white rounded-lg px-3 py-1 cursor-pointer border border-slate-200 bg-red-500 hover:bg-red-600 transition-colors"
                        >
                            <span className="text-sm font-semibold">Clear Filters</span>
                        </button>
                    ) : null}
                    <PaginationMini
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPreviousPage={onPreviousPage}
                        onNextPage={onNextPage}
                    />
                </div>
            </div>
        </div>
    );
}

function FilterSelect({
    label,
    value,
    options,
    onChange,
}: {
    label: string;
    value: string;
    options: string[];
    onChange: (value: string) => void;
}) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLLabelElement | null>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    function handleSelect(option: string) {
        onChange(option);
        setIsOpen(false);
    }

    return (
        <label
            ref={dropdownRef}
            className="relative block"
        >
            <span className="px-2 text-xs font-bold text-slate-600 uppercase tracking-tight">
                {label}
            </span>

            <button
                type="button"
                onClick={() => setIsOpen(current => !current)}
                className={[
                    'mt-1 flex w-full items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-xs text-slate-700 transition-shadow',
                    'hover:border-slate-300 focus:outline-none',
                ].join(' ')}
            >
                <span className="truncate">
                    {value}
                </span>

                <ChevronDown
                    size={16}
                    strokeWidth={2.4}
                    className={[
                        'shrink-0 text-slate-400 transition-transform',
                        isOpen ? 'rotate-180' : '',
                    ].join(' ')}
                />
            </button>

            {isOpen ? (
                <div className="absolute left-0 right-0 top-full z-30 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg">
                    <div className="max-h-56 overflow-y-auto p-1">
                        {options.map(option => {
                            const isSelected = value === option;

                            return (
                                <button
                                    key={option}
                                    type="button"
                                    onClick={() => handleSelect(option)}
                                    className={[
                                        'flex w-full cursor-pointer items-center justify-between gap-3 rounded-md px-3 py-1 text-left transition-colors',
                                        isSelected
                                            ? 'bg-blue-50 text-blue-600'
                                            : 'text-slate-700 hover:bg-slate-100',
                                    ].join(' ')}
                                >
                                    <span className="truncate">
                                        {option}
                                    </span>

                                    {isSelected ? (
                                        <Check
                                            size={15}
                                            strokeWidth={2.6}
                                            className="shrink-0"
                                        />
                                    ) : null}
                                </button>
                            );
                        })}
                    </div>
                </div>
            ) : null}
        </label>
    );
}

function FilterInput({
    label,
    value,
    placeholder,
    onChange,
}: {
    label: string;
    value: string;
    placeholder: string;
    onChange: (value: string) => void;
}) {
    return (
        <label className="block">
            <span className="px-2 text-xs font-bold text-slate-600 uppercase tracking-tight">
                {label}
            </span>

            <input
                value={value}
                onChange={event => onChange(event.target.value)}
                placeholder={placeholder}
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none transition-shadow"
            />
        </label>
    );
}

function PaginationMini({
    currentPage,
    totalPages,
    onPreviousPage,
    onNextPage,
}: {
    currentPage: number;
    totalPages: number;
    onPreviousPage: () => void;
    onNextPage: () => void;
}) {
    return (
        <div className="flex items-center gap-2">
            <button
                type="button"
                disabled={currentPage === 1}
                onClick={onPreviousPage}
                className="rounded-lg p-2 text-slate-700 cursor-pointer hover:bg-slate-100 transition-colors disabled:cursor-not-allowed disabled:opacity-40"
            >
                <ChevronLeft size={18} />
            </button>

            <span className="text-sm font-semibold text-slate-900">
                Page {currentPage} of {totalPages}
            </span>

            <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={onNextPage}
                className="rounded-lg p-2 text-slate-700 cursor-pointer hover:bg-slate-100 transition-colors disabled:cursor-not-allowed disabled:opacity-40"
            >
                <ChevronRight size={18} />
            </button>
        </div>
    );
}
