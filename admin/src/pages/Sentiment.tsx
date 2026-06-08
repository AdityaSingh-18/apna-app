import { useMemo, useState } from 'react';
import { motion, type Variants } from 'framer-motion';

import {
    sentimentOverview,
    sentimentTopics,
} from '@/data/sentimentData';
import { SentimentCharts } from '@/components/sentiment/SentimentCharts';
import { SentimentDeleteModal } from '@/components/sentiment/SentimentDeleteModal';
import { SentimentFormModal } from '@/components/sentiment/SentimentFormModal';
import { SentimentKpi } from '@/components/sentiment/SentimentKpi';
import { SentimentOverviewPanel } from '@/components/sentiment/SentimentOverviewPanel';
import { SentimentTopicsManager } from '@/components/sentiment/SentimentTopicsManager';
import type {
    SentimentDeleteModalState,
    SentimentFormModalState,
    SentimentOverview,
    SentimentTopic,
    SentimentTypeFilter,
    TopicStatusFilter,
} from '../types/sentiment';

const PAGE_SIZE = 5;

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

export function Sentiment() {
    const [overview, setOverview] =
        useState<SentimentOverview>(sentimentOverview);
    const [topics, setTopics] = useState<SentimentTopic[]>(sentimentTopics);
    const [searchQuery, setSearchQuery] = useState('');
    const [typeFilter, setTypeFilter] = useState<SentimentTypeFilter>('All');
    const [statusFilter, setStatusFilter] =
        useState<TopicStatusFilter>('All');
    const [currentPage, setCurrentPage] = useState(1);
    const [formModal, setFormModal] =
        useState<SentimentFormModalState>(null);
    const [deleteModal, setDeleteModal] =
        useState<SentimentDeleteModalState>(null);

    const filteredTopics = useMemo(() => {
        const normalizedSearch = searchQuery.trim().toLowerCase();

        return topics.filter(topic => {
            const matchesSearch =
                !normalizedSearch ||
                topic.title.toLowerCase().includes(normalizedSearch) ||
                topic.description.toLowerCase().includes(normalizedSearch) ||
                topic.source.toLowerCase().includes(normalizedSearch);

            const matchesType =
                typeFilter === 'All' || topic.sentimentType === typeFilter;

            const matchesStatus =
                statusFilter === 'All' || topic.status === statusFilter;

            return matchesSearch && matchesType && matchesStatus;
        });
    }, [searchQuery, statusFilter, topics, typeFilter]);

    const totalPages = Math.max(1, Math.ceil(filteredTopics.length / PAGE_SIZE));

    const paginatedTopics = useMemo(() => {
        const startIndex = (currentPage - 1) * PAGE_SIZE;

        return filteredTopics.slice(startIndex, startIndex + PAGE_SIZE);
    }, [currentPage, filteredTopics]);

    function resetPage() {
        setCurrentPage(1);
    }

    function handleSearchChange(value: string) {
        setSearchQuery(value);
        resetPage();
    }

    function handleTypeChange(value: SentimentTypeFilter) {
        setTypeFilter(value);
        resetPage();
    }

    function handleStatusChange(value: TopicStatusFilter) {
        setStatusFilter(value);
        resetPage();
    }

    function handleClearFilters() {
        setTypeFilter('All');
        setStatusFilter('All');
        resetPage();
    }

    function handleSaveOverview(updatedOverview: SentimentOverview) {
        setOverview(updatedOverview);
        setFormModal(null);
    }

    function handleSaveTopic(topic: SentimentTopic) {
        if (formModal?.type === 'topic' && formModal.mode === 'edit') {
            setTopics(current =>
                current.map(item => (item.id === topic.id ? topic : item))
            );
        } else {
            setTopics(current => [
                {
                    ...topic,
                    id: Date.now(),
                },
                ...current,
            ]);
        }

        resetPage();
        setFormModal(null);
    }

    function handleDeleteTopic() {
        if (!deleteModal) {
            return;
        }

        setTopics(current =>
            current.filter(topic => topic.id !== deleteModal.id)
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
                        Sentiment
                    </h1>

                    <p className="text-sm text-slate-500">
                        Mood score, sentiment breakdown, and trending public topics.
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
                    <SentimentKpi
                        overview={overview}
                        topics={topics}
                    />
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
                    <SentimentOverviewPanel
                        overview={overview}
                        onEdit={() =>
                            setFormModal({
                                type: 'overview',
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
                    <SentimentTopicsManager
                        topics={paginatedTopics}
                        currentPage={currentPage}
                        totalPages={totalPages}
                        totalRecords={filteredTopics.length}
                        searchQuery={searchQuery}
                        typeFilter={typeFilter}
                        statusFilter={statusFilter}
                        onSearchChange={handleSearchChange}
                        onTypeChange={handleTypeChange}
                        onStatusChange={handleStatusChange}
                        onClearFilters={handleClearFilters}
                        onAddTopic={() =>
                            setFormModal({
                                type: 'topic',
                                mode: 'add',
                            })
                        }
                        onPreviousPage={goToPreviousPage}
                        onNextPage={goToNextPage}
                        onPageChange={goToPage}
                        onEdit={topic =>
                            setFormModal({
                                type: 'topic',
                                mode: 'edit',
                                topic,
                            })
                        }
                        onDelete={topic =>
                            setDeleteModal({
                                id: topic.id,
                                title: topic.title,
                            })
                        }
                    />
                </motion.section>

                <motion.section
                    initial="hidden"
                    animate="show"
                    variants={sectionAnimation}
                    transition={{
                        delay: 0.38,
                        duration: 0.4,
                        ease: [0.16, 1, 0.3, 1],
                    }}
                >
                    <SentimentCharts topics={filteredTopics} />
                </motion.section>
            </div>

            <SentimentFormModal
                modal={formModal}
                overview={overview}
                onClose={() => setFormModal(null)}
                onSaveOverview={handleSaveOverview}
                onSaveTopic={handleSaveTopic}
            />

            <SentimentDeleteModal
                modal={deleteModal}
                onClose={() => setDeleteModal(null)}
                onDelete={handleDeleteTopic}
            />
        </>
    );
}
