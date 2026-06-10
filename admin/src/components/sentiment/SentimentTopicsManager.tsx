import {
    Check,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Edit,
    Plus,
    Search,
    Trash2,
} from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type {
    SentimentTopic,
    SentimentTypeFilter,
    TopicStatusFilter,
} from "@/types/sentiment";

type PaginationItem = number | "ellipsis";

type SentimentTopicsManagerProps = {
    topics: SentimentTopic[];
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
    "All",
    "Positive",
    "Neutral",
    "Negative",
];
const statusOptions: TopicStatusFilter[] = ["All", "Trending", "Inactive"];

export function SentimentTopicsManager({
    topics,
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
}: SentimentTopicsManagerProps) {
    const hasFilters = typeFilter !== "All" || statusFilter !== "All";

    return (
        <div className="min-w-0 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="border-b border-slate-200 px-6 py-4">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <h2 className="text-base font-bold tracking-tight text-slate-900">
                            Trending Topics
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Search, filter, add and manage sentiment topics.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onAddTopic}
                        className="inline-flex w-fit items-center gap-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 shadow-sm transition-colors px-3 py-2"
                    >
                        <Plus size={16} strokeWidth={2.4} />
                        Add Topic
                    </button>
                </div>

                <div className="mt-5 grid gap-4 lg:grid-cols-[1.6fr_0.9fr_0.9fr]">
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
                                onChange={(event) =>
                                    onSearchChange(event.target.value)
                                }
                                placeholder="Topic, description or source"
                                className="h-10 min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                            />
                        </div>
                    </label>
                    <CustomSelect
                        label="Sentiment"
                        value={typeFilter}
                        options={typeOptions}
                        onChange={(value) =>
                            onTypeChange(value as SentimentTypeFilter)
                        }
                    />
                    <CustomSelect
                        label="Status"
                        value={statusFilter}
                        options={statusOptions}
                        onChange={(value) =>
                            onStatusChange(value as TopicStatusFilter)
                        }
                    />
                </div>

                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-2">
                        <Pagination
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPreviousPage={onPreviousPage}
                            onNextPage={onNextPage}
                            onPageChange={onPageChange}
                        />
                        {hasFilters ? (
                            <button
                                type="button"
                                onClick={onClearFilters}
                                className="text-slate-700 rounded-lg font-semibold hover:bg-slate-100 transition-colors px-3 py-2 text-sm"
                            >
                                Clear Filters
                            </button>
                        ) : null}
                    </div>
                    <p className="text-sm font-semibold text-slate-700">
                        {totalRecords} records found
                    </p>
                </div>
            </div>

            {topics.length > 0 ? (
                <div className="divide-y divide-slate-100">
                    {topics.map((topic) => (
                        <TopicRow
                            key={topic.id}
                            topic={topic}
                            onEdit={() => onEdit(topic)}
                            onDelete={() => onDelete(topic)}
                        />
                    ))}
                </div>
            ) : (
                <div className="px-6 py-10 text-center">
                    <p className="text-sm font-semibold text-slate-900">
                        No topics found
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                        Try changing search or filter values.
                    </p>
                </div>
            )}

            <div className="border-t border-slate-200 px-6 py-4">
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPreviousPage={onPreviousPage}
                    onNextPage={onNextPage}
                    onPageChange={onPageChange}
                />
            </div>
        </div>
    );
}

function TopicRow({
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
            whileHover={{ x: 3 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="px-6 py-4 hover:bg-slate-50 transition-colors"
        >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-slate-900">
                            {topic.title}
                        </h3>
                        <Badge
                            label={topic.sentimentType}
                            tone={getSentimentTone(topic.sentimentType)}
                        />
                        <Badge
                            label={topic.status}
                            tone={
                                topic.status === "Trending" ? "blue" : "slate"
                            }
                        />
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                        {topic.description}
                    </p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Source: {topic.source}
                    </p>
                    <div className="mt-3 max-w-md">
                        <div className="mb-1 flex items-center justify-between">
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
                                className={`h-2 rounded-full ${getSentimentBarColor(topic.sentimentType)}`}
                            />
                        </div>
                    </div>
                </div>
                <RowActions onEdit={onEdit} onDelete={onDelete} />
            </div>
        </motion.div>
    );
}

function RowActions({
    onEdit,
    onDelete,
}: {
    onEdit: () => void;
    onDelete: () => void;
}) {
    return (
        <div className="flex shrink-0 justify-end gap-1">
            <button
                type="button"
                onClick={onEdit}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
            >
                <Edit size={16} />
            </button>
            <button
                type="button"
                onClick={onDelete}
                className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors"
            >
                <Trash2 size={16} />
            </button>
        </div>
    );
}

function CustomSelect({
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
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    function handleSelect(option: string) {
        onChange(option);
        setIsOpen(false);
    }

    return (
        <label ref={dropdownRef} className="relative block">
            <span className="px-2 text-xs font-bold text-slate-600 uppercase tracking-tight">
                {label}
            </span>
            <button
                type="button"
                onClick={() => setIsOpen((current) => !current)}
                className="mt-1 flex w-full items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-sm text-slate-900 transition-shadow hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
                <span className="truncate">{value}</span>
                <ChevronDown
                    size={16}
                    strokeWidth={2.4}
                    className={[
                        "shrink-0 text-slate-400 transition-transform",
                        isOpen ? "rotate-180" : "",
                    ].join(" ")}
                />
            </button>
            {isOpen ? (
                <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg">
                    <div className="max-h-56 overflow-y-auto p-1">
                        {options.map((option) => {
                            const isSelected = value === option;
                            return (
                                <button
                                    key={option}
                                    type="button"
                                    onClick={() => handleSelect(option)}
                                    className={[
                                        "flex w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors",
                                        isSelected
                                            ? "bg-blue-50 text-blue-700"
                                            : "text-slate-700 hover:bg-slate-50",
                                    ].join(" ")}
                                >
                                    <span className="truncate font-medium">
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

function Pagination({
    currentPage,
    totalPages,
    onPreviousPage,
    onNextPage,
    onPageChange,
}: {
    currentPage: number;
    totalPages: number;
    onPreviousPage: () => void;
    onNextPage: () => void;
    onPageChange: (page: number) => void;
}) {
    const pages = getPaginationItems(currentPage, totalPages);

    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm font-semibold text-slate-500">
                Page {currentPage} of {totalPages}
            </p>
            <div className="flex flex-wrap items-center gap-2">
                <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={onPreviousPage}
                    className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    <ChevronLeft size={16} strokeWidth={2.4} />
                    Prev
                </button>
                <div className="flex flex-wrap items-center gap-1">
                    {pages.map((item, index) => {
                        if (item === "ellipsis") {
                            return (
                                <span
                                    key={`ellipsis-${index}`}
                                    className="flex h-9 min-w-9 items-center justify-center rounded-lg px-2 text-sm font-bold text-slate-400"
                                >
                                    ...
                                </span>
                            );
                        }
                        const isActive = item === currentPage;
                        return (
                            <button
                                key={item}
                                type="button"
                                onClick={() => onPageChange(item)}
                                className={[
                                    "h-9 min-w-9 rounded-lg px-3 text-sm font-bold transition-colors",
                                    isActive
                                        ? "bg-slate-900 text-white"
                                        : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
                                ].join(" ")}
                            >
                                {item}
                            </button>
                        );
                    })}
                </div>
                <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={onNextPage}
                    className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Next
                    <ChevronRight size={16} strokeWidth={2.4} />
                </button>
            </div>
        </div>
    );
}

function getPaginationItems(
    currentPage: number,
    totalPages: number,
): PaginationItem[] {
    if (totalPages <= 7) {
        return Array.from({ length: totalPages }, (_, index) => index + 1);
    }
    const pages: PaginationItem[] = [];
    const leftSibling = Math.max(currentPage - 1, 1);
    const rightSibling = Math.min(currentPage + 1, totalPages);
    pages.push(1);
    if (leftSibling > 2) pages.push("ellipsis");
    for (let page = leftSibling; page <= rightSibling; page++) {
        if (page !== 1 && page !== totalPages) pages.push(page);
    }
    if (rightSibling < totalPages - 1) pages.push("ellipsis");
    pages.push(totalPages);
    return pages;
}

function Badge({
    label,
    tone = "slate",
}: {
    label: string;
    tone?: "slate" | "blue" | "green" | "red";
}) {
    const toneClasses = {
        slate: "bg-slate-100 text-slate-600",
        blue: "bg-blue-100 text-blue-600",
        green: "bg-emerald-100 text-emerald-600",
        red: "bg-red-100 text-red-600",
    };
    return (
        <span
            className={[
                "px-2 py-1 text-[10px] font-bold rounded uppercase tracking-wider",
                toneClasses[tone],
            ].join(" ")}
        >
            {label}
        </span>
    );
}

function getSentimentTone(type: SentimentTopic["sentimentType"]) {
    if (type === "Positive") return "green";
    if (type === "Negative") return "red";
    return "slate";
}

function getSentimentBarColor(type: SentimentTopic["sentimentType"]) {
    if (type === "Positive") return "bg-emerald-500";
    if (type === "Negative") return "bg-red-500";
    return "bg-slate-400";
}
