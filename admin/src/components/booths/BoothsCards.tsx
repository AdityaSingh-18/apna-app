import {
    useEffect,
    useMemo,
    useState,
} from 'react';

import { motion } from 'framer-motion';

import {
    AlertTriangle,
    Landmark,
    Plus,
    Search,
    SearchX,
} from 'lucide-react';

import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';
import { Panel } from '../ui/Panel';
import { FilterSelect } from '../ui/FilterSelect';
import { FilterInput } from '../ui/FilterInput';
import { ActionButtons } from '../ui/ActionButtons';
import { Badge } from '../ui/Badge';
import { Pagination } from '../ui/Pagination';
import { ProgressBar } from '../charts/ProgressBar';
import { EmptyState } from '../ui/EmptyState';

import type {
    Booth,
    PerformanceFilter,
    StatusFilter,
} from '@/types/booths';
import { getTurnoutPercentage, onlyNumbers } from '@/utils';

const PAGE_SIZE = 6;
const MIN_TURNOUT = 0;
const MAX_TURNOUT = 100;

type BoothsCardsProps = {
    booths: Booth[];
    onFilteredBoothsChange: (booths: Booth[]) => void;
    onAddBooth: () => void;
    onEdit: (booth: Booth) => void;
    onDelete: (booth: Booth) => void;
};

const performanceOptions: PerformanceFilter[] = [
    'All',
    'Strong',
    'Moderate',
    'Weak',
    'Unknown',
];

const statusOptions: StatusFilter[] = [
    'All',
    'Active',
    'Critical',
    'Watch',
    'Pending',
];

export function BoothsCards({
    booths,
    onFilteredBoothsChange,
    onAddBooth,
    onEdit,
    onDelete,
}: BoothsCardsProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [performanceFilter, setPerformanceFilter] =
        useState<PerformanceFilter>('All');
    const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
    const [minTurnout, setMinTurnout] = useState('');
    const [maxTurnout, setMaxTurnout] = useState('');
    const [currentPage, setCurrentPage] = useState(1);

    const filteredBooths = useMemo(() => {
        const normalizedSearch = searchQuery.trim().toLowerCase();

        return booths.filter(booth => {
            const turnout = getTurnoutPercentage(booth);

            const matchesSearch =
                !normalizedSearch ||
                booth.boothNumber.toLowerCase().includes(normalizedSearch) ||
                booth.location.toLowerCase().includes(normalizedSearch) ||
                booth.area.toLowerCase().includes(normalizedSearch);

            const matchesPerformance =
                performanceFilter === 'All' ||
                booth.performance === performanceFilter;

            const matchesStatus =
                statusFilter === 'All' || booth.status === statusFilter;

            const matchesTurnout = matchesTurnoutRange(
                turnout,
                minTurnout,
                maxTurnout
            );

            return (
                matchesSearch &&
                matchesPerformance &&
                matchesStatus &&
                matchesTurnout
            );
        });
    }, [
        booths,
        maxTurnout,
        minTurnout,
        performanceFilter,
        searchQuery,
        statusFilter,
    ]);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredBooths.length / PAGE_SIZE)
    );

    const paginatedBooths = useMemo(() => {
        const startIndex = (currentPage - 1) * PAGE_SIZE;

        return filteredBooths.slice(startIndex, startIndex + PAGE_SIZE);
    }, [currentPage, filteredBooths]);

    const hasFilters =
        performanceFilter !== 'All' ||
        statusFilter !== 'All' ||
        Boolean(minTurnout || maxTurnout);

    const hasBooths = booths.length > 0;

    useEffect(() => {
        onFilteredBoothsChange(filteredBooths);
    }, [filteredBooths, onFilteredBoothsChange]);

    useEffect(() => {
        if (currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [currentPage, totalPages]);

    function resetPage() {
        setCurrentPage(1);
    }

    function handleSearchChange(value: string) {
        setSearchQuery(value);
        resetPage();
    }

    function handlePerformanceChange(value: PerformanceFilter) {
        setPerformanceFilter(value);
        resetPage();
    }

    function handleStatusChange(value: StatusFilter) {
        setStatusFilter(value);
        resetPage();
    }

    function handleMinTurnoutChange(value: string) {
        setMinTurnout(onlyNumbers(value));
        resetPage();
    }

    function handleMaxTurnoutChange(value: string) {
        setMaxTurnout(onlyNumbers(value));
        resetPage();
    }

    function handleClearFilters() {
        setPerformanceFilter('All');
        setStatusFilter('All');
        setMinTurnout('');
        setMaxTurnout('');
        resetPage();
    }

    function goToPreviousPage() {
        setCurrentPage(page => Math.max(1, page - 1));
    }

    function goToNextPage() {
        setCurrentPage(page => Math.min(totalPages, page + 1));
    }

    function goToPage(page: number) {
        setCurrentPage(page);
    }

    return (
        <section>
            <SectionHeader
                title="Booth Records"
                description="Search, filter and manage booth records."
                border="border-green-500"
                action={
                    <Button
                        label="Add Booth"
                        icon={Plus}
                        onClick={onAddBooth}
                        bgColor="blue"
                    />
                }
            />

            <Panel>
                {!hasBooths ? (
                    <div className="flex min-h-[25rem] items-center justify-center">
                        <EmptyState
                            text="No Booths Added Yet"
                            subtext="Add booth records to start tracking turnout, status, and performance."
                            icon={Landmark}
                        />
                    </div>
                ) : (
                    <>
                        <div>
                            <div className="grid gap-4 lg:grid-cols-[1.6fr_0.9fr_0.9fr_0.7fr_0.7fr]">
                                <label className="block">
                                    <span className="px-2 text-xs font-bold uppercase tracking-tight text-slate-600">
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
                                                handleSearchChange(
                                                    event.target.value
                                                )
                                            }
                                            placeholder="Booth number, location or area"
                                            className="h-10 min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                                        />
                                    </div>
                                </label>

                                <FilterSelect
                                    label="Performance"
                                    value={performanceFilter}
                                    options={performanceOptions}
                                    onChange={value =>
                                        handlePerformanceChange(
                                            value as PerformanceFilter
                                        )
                                    }
                                />

                                <FilterSelect
                                    label="Status"
                                    value={statusFilter}
                                    options={statusOptions}
                                    onChange={value =>
                                        handleStatusChange(value as StatusFilter)
                                    }
                                />

                                <FilterInput
                                    label="Min Turnout"
                                    value={minTurnout}
                                    placeholder="0"
                                    onChange={handleMinTurnoutChange}
                                />

                                <FilterInput
                                    label="Max Turnout"
                                    value={maxTurnout}
                                    placeholder="100"
                                    onChange={handleMaxTurnoutChange}
                                />
                            </div>

                            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-sm font-semibold text-slate-700">
                                    {filteredBooths.length} records found
                                </p>

                                <div className="flex flex-wrap items-center gap-2">
                                    {hasFilters ? (
                                        <button
                                            type="button"
                                            onClick={handleClearFilters}
                                            className="cursor-pointer rounded-lg border border-slate-200 bg-red-500 px-3 py-1 text-white transition-colors hover:bg-red-600"
                                        >
                                            <span className="text-sm font-semibold">
                                                Clear Filters
                                            </span>
                                        </button>
                                    ) : null}

                                    <Pagination
                                        currentPage={currentPage}
                                        totalPages={totalPages}
                                        onPreviousPage={goToPreviousPage}
                                        onNextPage={goToNextPage}
                                        onPageChange={goToPage}
                                    />
                                </div>
                            </div>
                        </div>

                        {paginatedBooths.length > 0 ? (
                            <div className="my-4 min-h-[25rem] max-h-[37.5rem] overflow-y-auto pr-1">
                                <div className="grid content-start items-start gap-4 md:grid-cols-2">
                                    {paginatedBooths.map(booth => (
                                        <BoothCard
                                            key={booth.id}
                                            booth={booth}
                                            onEdit={() => onEdit(booth)}
                                            onDelete={() => onDelete(booth)}
                                        />
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="flex min-h-[25rem] items-center justify-center">
                                <EmptyState
                                    text="No Booths Found"
                                    subtext="Try changing the search keyword or removing some filters."
                                    icon={SearchX}
                                />
                            </div>
                        )}

                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPreviousPage={goToPreviousPage}
                            onNextPage={goToNextPage}
                            onPageChange={goToPage}
                        />
                    </>
                )}
            </Panel>
        </section>
    );
}

function BoothCard({
    booth,
    onEdit,
    onDelete,
}: {
    booth: Booth;
    onEdit: () => void;
    onDelete: () => void;
}) {
    const turnout = getTurnoutPercentage(booth);

    return (
        <motion.div
            transition={{
                duration: 0.18,
                ease: 'easeOut',
            }}
            className="h-fit self-start rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-slate-300"
        >
            <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Booth #{booth.boothNumber}
                    </p>

                    <h3 className="mt-2 truncate text-base font-bold text-slate-900">
                        {booth.location}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                        {booth.area}
                    </p>
                </div>

                <ActionButtons
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
                <SmallMetric
                    label="Total Voters"
                    value={String(booth.totalVoters)}
                />

                <SmallMetric
                    label="Voted"
                    value={String(booth.votedCount)}
                />
            </div>

            <div className="mt-5">
                <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-700">
                        Turnout
                    </span>

                    <span className="text-sm font-bold text-slate-900">
                        {turnout}%
                    </span>
                </div>

                <ProgressBar
                    value={turnout}
                    bgColor={
                        turnout >= 70
                            ? 'bg-green-500'
                            : turnout >= 50
                                ? 'bg-amber-500'
                                : 'bg-red-500'
                    }
                />
            </div>

            <div className="mt-6 flex items-center justify-between gap-4">
                <div className="flex gap-2">
                    <Badge
                        label={booth.performance}
                        tone={
                            booth.performance === 'Strong'
                                ? 'green'
                                : booth.performance === 'Moderate'
                                    ? 'blue'
                                    : booth.performance === 'Weak'
                                        ? 'red'
                                        : 'amber'
                        }
                    />

                    <Badge
                        label={booth.status}
                        tone={
                            booth.status === 'Active'
                                ? 'green'
                                : booth.status === 'Critical'
                                    ? 'red'
                                    : booth.status === 'Watch'
                                        ? 'amber'
                                        : 'blue'
                        }
                    />
                </div>

                {booth.status === 'Critical' ||
                booth.performance === 'Weak' ? (
                    <div className="flex items-start gap-2 rounded-lg bg-red-50 px-3 py-1.5 text-red-600">
                        <AlertTriangle
                            size={16}
                            strokeWidth={2.5}
                            className="mt-0.5 shrink-0"
                        />

                        <p className="text-sm font-semibold">
                            Needs field follow-up
                        </p>
                    </div>
                ) : null}
            </div>
        </motion.div>
    );
}

function SmallMetric({
    label,
    value,
}: {
    label: string;
    value: string;
}) {
    return (
        <div className="rounded-lg bg-slate-50 p-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {label}
            </p>

            <p className="mt-1 text-lg font-bold text-slate-900">
                {value}
            </p>
        </div>
    );
}

function matchesTurnoutRange(
    turnout: number,
    minTurnout: string,
    maxTurnout: string
) {
    const rawMin = minTurnout ? Number(minTurnout) : MIN_TURNOUT;
    const rawMax = maxTurnout ? Number(maxTurnout) : MAX_TURNOUT;

    const min = Math.max(rawMin, MIN_TURNOUT);
    const max = Math.min(rawMax, MAX_TURNOUT);

    const lower = Math.min(min, max);
    const upper = Math.max(min, max);

    return turnout >= lower && turnout <= upper;
}
