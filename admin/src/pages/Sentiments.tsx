import {
    useMemo,
    useState,
} from 'react';

import { motion } from 'framer-motion';

import {
    MessageCircle,
    SmilePlus,
    TrendingDown,
    TrendingUp,
} from 'lucide-react';

import { StatsCard } from '@/components/ui/StatsCard';
import { SentimentTopicsManager } from '@/components/sentiment/SentimentTopicsManager';
import { SentimentOverviewPanel } from '@/components/sentiment/SentimentOverviewPanel';
import { DeleteModal } from '@/components/ui/DeleteModal';
import { SentimentFormModal } from '@/components/sentiment/SentimentFormModal';
import { SentimentCharts } from '@/components/sentiment/SentimentCharts';
import { PageHeader } from '@/components/ui/PageHeader';

import {
    sentimentOverview,
    sentimentTopics,
} from '@/data/sentimentData';

import { fadeUpAnimation, staggerAnimation } from '@/lib/animation';

import type {
    SentimentFormModalState,
    SentimentOverview,
    SentimentTopic,
    SentimentTypeFilter,
    TopicStatusFilter,
} from '@/types/sentiment';
import type { DeleteModalState } from '@/types/index';

const PAGE_SIZE = 6;

export const Sentiments = () => {
    const [overview, setOverview] =
        useState<SentimentOverview>(sentimentOverview);
    const [topics, setTopics] = useState<SentimentTopic[]>(sentimentTopics);
    const [searchQuery, setSearchQuery] = useState('');
    const [typeFilter, setTypeFilter] = useState<SentimentTypeFilter>('All');
    const [statusFilter, setStatusFilter] = useState<TopicStatusFilter>('All');
    const [currentPage, setCurrentPage] = useState(1);
    const [formModal, setFormModal] = useState<SentimentFormModalState>(null);
    const [deleteModal, setDeleteModal] = useState<DeleteModalState>(null);

    const filteredTopics = useMemo(() => {
        const normalizedSearch = searchQuery.trim().toLowerCase();

        return topics.filter(topic => {
            const matchesSearch =
                !normalizedSearch ||
                topic.title.toLowerCase().includes(normalizedSearch) ||
                topic.description.toLowerCase().includes(normalizedSearch);

            const matchesType =
                typeFilter === 'All' || topic.sentimentType === typeFilter;

            const matchesStatus =
                statusFilter === 'All' || topic.status === statusFilter;

            return matchesSearch && matchesType && matchesStatus;
        });
    }, [searchQuery, statusFilter, topics, typeFilter]);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredTopics.length / PAGE_SIZE)
    );

    const paginatedTopics = useMemo(() => {
        const startIndex = (currentPage - 1) * PAGE_SIZE;

        return filteredTopics.slice(startIndex, startIndex + PAGE_SIZE);
    }, [currentPage, filteredTopics]);

    const trendingCount = topics.filter(
        topic => topic.status === 'Trending'
    ).length;

    const negativeCount = topics.filter(
        topic => topic.sentimentType === 'Negative'
    ).length;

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
        setSearchQuery('');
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

    const SentimentKpiData = [
        {
            title: 'Positive',
            value: `${overview.positivePercentage}%`,
            subtext: 'Positive sentiment share',
            icon: SmilePlus,
            textColor: 'text-emerald-600',
            borderColor: 'border-emerald-500',
        },
        {
            title: 'Negative',
            value: `${overview.negativePercentage}%`,
            subtext: 'Negative sentiment share',
            icon: TrendingDown,
            textColor: 'text-red-600',
            borderColor: 'border-red-500',
        },
        {
            title: 'Trending Topics',
            value: String(trendingCount),
            subtext: 'Topics currently trending',
            icon: TrendingUp,
            textColor: 'text-amber-600',
            borderColor: 'border-amber-500',
        },
        {
            title: 'Risk Topics',
            value: String(negativeCount),
            subtext: 'Negative topic count',
            icon: MessageCircle,
            textColor: 'text-slate-900',
            borderColor: 'border-slate-500',
        },
    ];

    return (
        <>
            <motion.div
                variants={staggerAnimation}
                initial="hidden"
                animate="show"
                className="space-y-12"
            >
                <motion.div variants={fadeUpAnimation}>
                    <PageHeader
                        eyebrow="Sentiments Analysis"
                        title="Sentiments"
                        description="Mood score, sentiment breakdown, and trending public topics."
                    />

                    <StatsCard statsData={SentimentKpiData} />
                </motion.div>

                <motion.section variants={fadeUpAnimation}>
                    <SentimentTopicsManager
                        topics={paginatedTopics}
                        totalTopics={topics.length}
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

                <motion.section variants={fadeUpAnimation}>
                    <SentimentOverviewPanel
                        overview={overview}
                        onEdit={() =>
                            setFormModal({
                                type: 'overview',
                            })
                        }
                    />
                </motion.section>

                <motion.section variants={fadeUpAnimation}>
                    <SentimentCharts topics={filteredTopics} />
                </motion.section>
            </motion.div>

            <SentimentFormModal
                modal={formModal}
                overview={overview}
                onClose={() => setFormModal(null)}
                onSaveOverview={handleSaveOverview}
                onSaveTopic={handleSaveTopic}
            />

            <DeleteModal
                modal={deleteModal}
                itemType="Topic"
                onClose={() => setDeleteModal(null)}
                onDelete={handleDeleteTopic}
            />
        </>
    );
};
