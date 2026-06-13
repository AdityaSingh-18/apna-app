import { motion } from 'framer-motion';

import {
    MessageCircleX,
    MessageSquarePlus,
    Plus,
    Search,
} from 'lucide-react';

import { SectionHeader } from '../ui/SectionHeader';
import { Button } from '../ui/Button';
import { Panel } from '../ui/Panel';
import { FilterSelect } from '../ui/FilterSelect';
import { EmptyState } from '../ui/EmptyState';
import { ActionButtons } from '../ui/ActionButtons';
import { Pagination } from '../ui/Pagination';
import { Badge } from '../ui/Badge';

import type {
    SentimentTopic,
    SentimentTypeFilter,
    TopicStatusFilter,
} from '@/types/sentiment';

type SentimentTopicsManagerProps = {
    topics: SentimentTopic[];
    totalTopics: number;
    currentPage: number;
    totalPages: number;
    totalRecords: number;
    searchQuery: string;
    typeFilter: SentimentTypeFilter;
    statusFilter: TopicStatusFilter;
    onSearchChange: (value: string) => void;
    onTypeChange: (value: SentimentTypeFilter) => void;
    onStatusChange: (value: TopicStatusFilter) => void;
    onClearFilters: () => void;
    onAddTopic: () => void;
    onPreviousPage: () => void;
    onNextPage: () => void;
    onPageChange: (page: number) => void;
    onEdit: (topic: SentimentTopic) => void;
    onDelete: (topic: SentimentTopic) => void;
};

const typeOptions: SentimentTypeFilter[] = [
    'All',
    'Positive',
    'Neutral',
    'Negative',
];

const statusOptions: TopicStatusFilter[] = [
    'All',
    'Trending',
    'Inactive',
];

export const SentimentTopicsManager = ({
    topics,
    totalTopics,
    currentPage,
    totalPages,
    totalRecords,
    searchQuery,
    typeFilter,
    statusFilter,
    onSearchChange,
    onTypeChange,
    onStatusChange,
    onClearFilters,
    onAddTopic,
    onPreviousPage,
    onNextPage,
    onPageChange,
    onEdit,
    onDelete,
}: SentimentTopicsManagerProps) => {
    const hasTopics = totalTopics > 0;
    const hasFilters =
        searchQuery.trim() !== '' ||
        typeFilter !== 'All' ||
        statusFilter !== 'All';

    return (
        <section>
            <SectionHeader
                title="Sentiment Topics"
                description="Search, filter, add and manage sentiment topics."
                border="border-pink-500"
                action={
                    <Button
                        label="Add Topic"
                        icon={Plus}
                        onClick={onAddTopic}
                        bgColor="blue"
                    />
                }
            />

            <Panel>
                {!hasTopics ? (
                    <div className="flex min-h-[25rem] items-center justify-center">
                        <EmptyState
                            text="No Topics Added Yet"
                            subtext="Add sentiment topics to start tracking public mood, reactions, and discussion trends."
                            icon={MessageSquarePlus}
                        />
                    </div>
                ) : (
                    <>
                        <div>
                            <div className="grid gap-4 lg:grid-cols-[1.6fr_0.9fr_0.9fr]">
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
                                                onSearchChange(
                                                    event.target.value
                                                )
                                            }
                                            placeholder="Topic or description"
                                            className="h-10 min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                                        />
                                    </div>
                                </label>

                                <FilterSelect
                                    label="Sentiment"
                                    value={typeFilter}
                                    options={typeOptions}
                                    onChange={value =>
                                        onTypeChange(
                                            value as SentimentTypeFilter
                                        )
                                    }
                                />

                                <FilterSelect
                                    label="Status"
                                    value={statusFilter}
                                    options={statusOptions}
                                    onChange={value =>
                                        onStatusChange(
                                            value as TopicStatusFilter
                                        )
                                    }
                                />
                            </div>

                            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-sm font-semibold text-slate-700">
                                    {totalRecords} records found
                                </p>

                                <div className="flex flex-wrap items-center gap-2">
                                    {hasFilters ? (
                                        <button
                                            type="button"
                                            onClick={onClearFilters}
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
                                        onPreviousPage={onPreviousPage}
                                        onNextPage={onNextPage}
                                        onPageChange={onPageChange}
                                    />
                                </div>
                            </div>
                        </div>

                        {topics.length > 0 ? (
                            <div className="my-4 min-h-[25rem] max-h-[37.5rem] overflow-y-auto pr-1">
                                <div className="grid content-start items-start gap-4 lg:grid-cols-2">
                                    {topics.map(topic => (
                                        <TopicCard
                                            key={topic.id}
                                            topic={topic}
                                            onEdit={() => onEdit(topic)}
                                            onDelete={() => onDelete(topic)}
                                        />
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="flex min-h-[25rem] items-center justify-center">
                                <EmptyState
                                    text="No Topics Found"
                                    subtext="Try changing the search keyword or removing some filters."
                                    icon={MessageCircleX}
                                />
                            </div>
                        )}

                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPreviousPage={onPreviousPage}
                            onNextPage={onNextPage}
                            onPageChange={onPageChange}
                        />
                    </>
                )}
            </Panel>
        </section>
    );
};

function TopicCard({
    topic,
    onEdit,
    onDelete,
}: {
    topic: SentimentTopic;
    onEdit: () => void;
    onDelete: () => void;
}) {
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
                    <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-base font-bold text-slate-900">
                            {topic.title}
                        </h3>

                        <Badge
                            label={topic.sentimentType}
                            tone={
                                topic.sentimentType === 'Positive'
                                    ? 'green'
                                    : topic.sentimentType === 'Negative'
                                        ? 'red'
                                        : 'slate'
                            }
                        />

                        <Badge
                            label={topic.status}
                            tone={
                                topic.status === 'Trending'
                                    ? 'blue'
                                    : 'slate'
                            }
                        />
                    </div>

                    <p className="mt-3 text-sm leading-6 text-slate-500">
                        {topic.description}
                    </p>
                </div>

                <ActionButtons
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            </div>

            <div className="mt-5">
                <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Score
                    </span>

                    <span className="text-sm font-bold text-slate-900">
                        {topic.percentage}%
                    </span>
                </div>

                <div className="h-2 rounded-full bg-slate-100">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${topic.percentage}%` }}
                        transition={{
                            duration: 0.8,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                        className={[
                            'h-2 rounded-full',
                            topic.sentimentType === 'Positive'
                                ? 'bg-green-500'
                                : topic.sentimentType === 'Negative'
                                    ? 'bg-red-500'
                                    : 'bg-slate-400',
                        ].join(' ')}
                    />
                </div>
            </div>
        </motion.div>
    );
}
