import { motion } from 'framer-motion';

import {
    AlertTriangle,
    Landmark,
    MapPin,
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

type BoothsCardsProps = {
    booths: Booth[];

    page: number;
    found: number;
    total: number;
    totalPages: number;
    setPage: (page: number) => void;

    searchQuery: string;
    onSearchChange: (value: string) => void;

    status: StatusFilter;
    setStatus: (value: StatusFilter) => void;

    performance: PerformanceFilter;
    setPerformance: (value: PerformanceFilter) => void;

    minTurnout: string;
    setMinTurnout: (value: string) => void;

    maxTurnout: string;
    setMaxTurnout: (value: string) => void;
    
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

    page,
    found,
    total,
    totalPages,
    setPage,

    searchQuery,
    onSearchChange,

    status,
    setStatus,

    performance,
    setPerformance,

    minTurnout,
    setMinTurnout,

    maxTurnout,
    setMaxTurnout,

    onAddBooth,
    onEdit,
    onDelete,
}: BoothsCardsProps) {
    const hasFilters =
        searchQuery !== "" ||
        status !== "All" ||
        performance !== "All" ||
        Boolean(minTurnout || maxTurnout || searchQuery);

    function resetPage() {
        setPage(1);
    }

    function handleSearchChange(value: string) {
        onSearchChange(value);
        resetPage();
    }

    function handleStatusChange(value: StatusFilter) {
        setStatus(value);
        resetPage();
    }

    function handlePerformanceChange(value: PerformanceFilter) {
        setPerformance(value);
        resetPage();
    }

    function handleMinTurnoutChange(value: string) {
        setMinTurnout(value.replace(/[^0-9]/g, ""));
        resetPage();
    }

    function handleMaxTurnoutChange(value: string) {
        setMaxTurnout(value.replace(/[^0-9]/g, ""));
        resetPage();
    }

    function handleClearFilters() {
        onSearchChange("");
        setStatus("All");
        setPerformance("All");
        setMinTurnout("");
        setMaxTurnout("");
        resetPage();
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
                {total === 0 ? (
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
                                    value={performance}
                                    options={performanceOptions}
                                    onChange={value =>
                                        handlePerformanceChange(
                                            value as PerformanceFilter
                                        )
                                    }
                                />

                                <FilterSelect
                                    label="Status"
                                    value={status}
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
                                    {found} records found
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
                                        page={page}
                                        totalPages={totalPages}
                                        setPage={setPage}
                                        setPreviousPage={() => setPage(page - 1)}
                                        setNextPage={() => setPage(page + 1)}
                                    />
                                </div>
                            </div>
                        </div>

                        {found > 0 ? (
                            <div className="my-4 h-[36rem] overflow-y-auto pr-1">
                                <div className="grid content-start items-start gap-4 md:grid-cols-3">
                                    {booths.map(booth => (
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
                            page={page}
                            totalPages={totalPages}
                            setPage={setPage}
                            setPreviousPage={() => setPage(page - 1)}
                            setNextPage={() => setPage(page + 1)}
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
    return (
        <motion.div
            transition={{
                duration: 0.18,
                ease: 'easeOut',
            }}
            className="h-fit self-start rounded-xl border border-slate-300 bg-white p-5 shadow-sm transition-colors hover:border-slate-300"
        >
            <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                    <p className="text-blue-600 text-sm uppercase font-[sans-serif] font-semibold tracking-wide">
                        Booth #{booth.boothNumber}
                    </p>

                    <h3 className="flex gap-1 text-[15px] items-center mt-2 truncate text-base font-semibold text-slate-700">
                        <MapPin size={12} />{booth.location}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                        {booth.region}
                    </p>
                </div>

                <ActionButtons
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            </div>

            <div className="mt-4 flex gap-4">
                <SmallMetric
                    label="Total Voters"
                    value={booth.totalVoters ?? 0}
                />

                <div className='h-12 bg-slate-300 w-0.5' />

                <SmallMetric
                    label="Voted"
                    value={booth.votedCount ?? 0}
                />
            </div>

            <div className="mt-4">
                <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-700">
                        Turnout
                    </span>

                    <span className="text-sm font-bold text-slate-900">
                        {booth.turnout}%
                    </span>
                </div>

                <ProgressBar
                    value={booth.turnout}
                    bgColor={
                        booth.turnout >= 70
                            ? 'bg-green-500'
                            : booth.turnout >= 50
                                ? 'bg-amber-500'
                                : 'bg-red-500'
                    }
                />
            </div>

            <div className="mt-4 flex items-center justify-between gap-2">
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

                {booth.status === 'Critical' || booth.performance === 'Weak' ? (
                    <div className="flex items-center gap-1 rounded-lg bg-red-50 px-3 py-1.5 text-red-600">
                        <AlertTriangle
                            size={14}
                            strokeWidth={2.5}
                            className="mt-0.5 shrink-0"
                        />

                        <p className="text-xs font-semibold">
                            Needs attention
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
    value: number;
}) {
    return (
        <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {label}
            </p>

            <p className="mt-1 font-semibold text-slate-900">
                {value}
            </p>
        </div>
    );
}
