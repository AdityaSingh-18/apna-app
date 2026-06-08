import { useMemo, useState } from 'react';
import { motion, type Variants } from 'framer-motion';

import { boothsData } from '@/data/boothsData';
import { BoothDeleteModal } from '@/components/booths/BoothDeleteModal';
import { BoothFormModal } from '@/components/booths/BoothFormModal';
import { BoothsCards } from '@/components/booths/BoothsCards';
import { BoothsCharts } from '@/components/booths/BoothsCharts';
import { BoothsKpi } from '@/components/booths/BoothsKpi';
import type {
    Booth,
    BoothDeleteModalState,
    BoothFormModalState,
    PerformanceFilter,
    StatusFilter,
} from '../types/booths';

const PAGE_SIZE = 6;
const MIN_TURNOUT = 0;
const MAX_TURNOUT = 100;

const sectionAnimation: Variants = {
    hidden: {
        opacity: 0,
        y: 14,
    },
    show: {
        opacity: 1,
        y: 0,
    },
};

export function Booths() {
    const [booths, setBooths] = useState<Booth[]>(boothsData);
    const [searchQuery, setSearchQuery] = useState('');
    const [performanceFilter, setPerformanceFilter] =
        useState<PerformanceFilter>('All');
    const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
    const [minTurnout, setMinTurnout] = useState('');
    const [maxTurnout, setMaxTurnout] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [formModal, setFormModal] = useState<BoothFormModalState>(null);
    const [deleteModal, setDeleteModal] =
        useState<BoothDeleteModalState>(null);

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

    const totalPages = Math.max(1, Math.ceil(filteredBooths.length / PAGE_SIZE));

    const paginatedBooths = useMemo(() => {
        const startIndex = (currentPage - 1) * PAGE_SIZE;

        return filteredBooths.slice(startIndex, startIndex + PAGE_SIZE);
    }, [currentPage, filteredBooths]);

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

    function handleSaveBooth(booth: Booth) {
        if (formModal?.mode === 'edit') {
            setBooths(current =>
                current.map(item => (item.id === booth.id ? booth : item))
            );
        } else {
            setBooths(current => [
                {
                    ...booth,
                    id: Date.now(),
                },
                ...current,
            ]);
        }

        resetPage();
        setFormModal(null);
    }

    function handleDeleteBooth() {
        if (!deleteModal) {
            return;
        }

        setBooths(current =>
            current.filter(booth => booth.id !== deleteModal.id)
        );

        resetPage();
        setDeleteModal(null);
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
        <>
            <div className="space-y-6">
                <motion.div
                    initial="hidden"
                    animate="show"
                    variants={sectionAnimation}
                    transition={{
                        duration: 0.35,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex flex-col gap-1"
                >
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                        Booths
                    </h1>

                    <p className="text-sm text-slate-500">
                        Booth records, turnout, performance and status tracking.
                    </p>
                </motion.div>

                <motion.section
                    initial="hidden"
                    animate="show"
                    variants={sectionAnimation}
                    transition={{
                        delay: 0.08,
                        duration: 0.4,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                >
                    <BoothsKpi booths={booths} />
                </motion.section>

                <motion.section
                    initial="hidden"
                    animate="show"
                    variants={sectionAnimation}
                    transition={{
                        delay: 0.18,
                        duration: 0.4,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                >
                    <BoothsCards
                        booths={paginatedBooths}
                        currentPage={currentPage}
                        totalPages={totalPages}
                        totalRecords={filteredBooths.length}
                        searchQuery={searchQuery}
                        performanceFilter={performanceFilter}
                        statusFilter={statusFilter}
                        minTurnout={minTurnout}
                        maxTurnout={maxTurnout}
                        onSearchChange={handleSearchChange}
                        onPerformanceChange={handlePerformanceChange}
                        onStatusChange={handleStatusChange}
                        onMinTurnoutChange={handleMinTurnoutChange}
                        onMaxTurnoutChange={handleMaxTurnoutChange}
                        onClearFilters={handleClearFilters}
                        onAddBooth={() =>
                            setFormModal({
                                mode: 'add',
                            })
                        }
                        onPreviousPage={goToPreviousPage}
                        onNextPage={goToNextPage}
                        onPageChange={goToPage}
                        onEdit={booth =>
                            setFormModal({
                                mode: 'edit',
                                booth,
                            })
                        }
                        onDelete={booth =>
                            setDeleteModal({
                                id: booth.id,
                                boothNumber: booth.boothNumber,
                            })
                        }
                    />
                </motion.section>

                <motion.section
                    initial="hidden"
                    animate="show"
                    variants={sectionAnimation}
                    transition={{
                        delay: 0.28,
                        duration: 0.4,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                >
                    <BoothsCharts booths={filteredBooths} />
                </motion.section>
            </div>

            <BoothFormModal
                modal={formModal}
                onClose={() => setFormModal(null)}
                onSave={handleSaveBooth}
            />

            <BoothDeleteModal
                modal={deleteModal}
                onClose={() => setDeleteModal(null)}
                onDelete={handleDeleteBooth}
            />
        </>
    );
}

function onlyNumbers(value: string) {
    return value.replace(/[^0-9]/g, '');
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

function getTurnoutPercentage(booth: Booth) {
    if (booth.totalVoters <= 0) {
        return 0;
    }

    return Math.round((booth.votedCount / booth.totalVoters) * 100);
}
