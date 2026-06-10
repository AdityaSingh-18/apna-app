import {
    ChevronLeft,
    ChevronRight,
    UsersRound,
    Edit,
    Trash2,
    Phone,
    MapPin,
} from 'lucide-react';
import { motion } from 'framer-motion';

import type { Voter } from '@/types/voters';
import type { ReactNode } from 'react';

type PaginationItem = number | 'ellipsis';

type VotersDataTableProps = {
    voters: Voter[];
    currentPage: number;
    totalPages: number;
    onPreviousPage: () => void;
    onNextPage: () => void;
    onPageChange: (page: number) => void;
    onEdit: (voter: Voter) => void;
    onDelete: (voter: Voter) => void;
};

export function VotersDataTable({
    voters,
    currentPage,
    totalPages,
    onPreviousPage,
    onNextPage,
    onPageChange,
    onEdit,
    onDelete,
}: VotersDataTableProps) {
    return (
        <>
            <div className="block divide-y divide-slate-300 md:hidden">
                {voters.map(voter => (
                    <MobileVoterCard
                        key={voter.id}
                        voter={voter}
                        onEdit={() => onEdit(voter)}
                        onDelete={() => onDelete(voter)}
                    />
                ))}
            </div>

            <div className="hidden md:block">
                <div className="overflow-hidden border border-slate-100 bg-white shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[860px] min-h-[300px] text-center">
                            <colgroup>
                                <col className="w-[8%]" />
                                <col className="w-[20%]" />
                                <col className="w-[7%]" />
                                <col className="w-[7%]" />
                                <col className="w-[15%]" />
                                <col className="w-[20%]" />
                                <col className="w-[8%]" />
                                <col className="w-[15%]" />
                            </colgroup>

                            <thead className="bg-slate-100 text-[11px] font-black uppercase tracking-[0.18em] text-slate-500">
                                <tr>
                                    <th className="py-4">#</th>
                                    <th className="py-4">Name</th>
                                    <th className="py-4">Age</th>
                                    <th className="py-4">Gender</th>
                                    <th className="py-4">Contact</th>
                                    <th className="py-4">Address</th>
                                    <th className="py-4">Category</th>
                                    <th className="py-4">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="text-sm">
                                {voters.length > 0 ? (
                                    voters.map(voter => (
                                        <tr
                                            key={voter.id}
                                            className="group transition-colors hover:bg-slate-50"
                                        >
                                            <td className='font-semibold text-slate-600 py-4'>
                                                {voter.id}
                                            </td>
                                            <td className="py-4">
                                                <div className="flex min-w-0 items-center gap-3">
                                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-600">
                                                        {getInitials(voter.name)}
                                                    </div>

                                                    <p className="min-w-0 truncate font-semibold text-gray-900">
                                                        {voter.name}
                                                    </p>
                                                </div>
                                            </td>

                                            <td className="whitespace-nowrap py-4 font-semibold text-slate-700">
                                                {voter.age}
                                            </td>

                                            <td className="whitespace-nowrap py-4">
                                                <Badge
                                                    label={voter.gender}
                                                    tone={voter.gender === 'F' ? 'pink' : 'blue'}
                                                />
                                            </td>

                                            <td className="py-4">
                                                <p className="truncate font-medium text-slate-600">
                                                    {voter.contact}
                                                </p>
                                            </td>

                                            <td className="py-4">
                                                <p className="truncate font-medium text-slate-600">
                                                    {voter.address}
                                                </p>
                                            </td>

                                            <td className="whitespace-nowrap py-4">
                                                <Badge label={voter.category} />
                                            </td>

                                            <td className="py-4">
                                                <RowActions
                                                    onEdit={() => onEdit(voter)}
                                                    onDelete={() => onDelete(voter)}
                                                />
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan={8}
                                            className="px-7 py-24"
                                        >
                                            <div className="flex flex-col items-center justify-center text-center">
                                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
                                                    <UsersRound
                                                        size={26}
                                                        strokeWidth={2.4}
                                                    />
                                                </div>

                                                <p className="mt-4 text-base font-black text-slate-950">
                                                    No voters found
                                                </p>

                                                <p className="mt-1 max-w-sm text-sm leading-6 text-slate-500">
                                                    Try changing the search keyword or removing some filters.
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div className="border-t border-slate-200 px-6 py-4">
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPreviousPage={onPreviousPage}
                    onNextPage={onNextPage}
                    onPageChange={onPageChange}
                />
            </div>
        </>
    );
}

function MobileVoterCard({
    voter,
    onEdit,
    onDelete,
}: {
    voter: Voter;
    onEdit: () => void;
    onDelete: () => void;
}) {
    return (
        <motion.div
            transition={{
                duration: 0.18,
                ease: 'easeOut',
            }}
            className="p-4 hover:bg-slate-50/70"
        >
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-[80%]">
                    <div className="flex gap-2 items-center justify-start">
                        <p className={`${voter.gender === "M" ? "text-blue-600 bg-blue-100" : "text-pink-600 bg-pink-100"} flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold`}>
                            {getInitials(voter.name)}
                        </p>
                        <p className="font-semibold text-slate-900">
                            {voter.name}
                        </p>
                    </div>

                    <p className="mt-2 text-[15px] flex gap-1 items-center justify-start text-slate-400">
                        <Phone size={15} strokeWidth={2.4}/>{voter.contact}
                    </p>

                    <p className="mt-1 text-[15px] flex gap-1 items-center justify-start text-slate-400">
                        <MapPin size={15} strokeWidth={2.4}/>{voter.address}
                    </p>

                    <div className="mt-4 grid grid-cols-3 gap-3">
                        <SmallMetric
                            label="Age"
                            value={String(voter.age)}
                        />

                        <SmallMetric
                            label="Gender"
                        >
                            <Badge
                                label={voter.gender}
                                tone={voter.gender === 'F' ? 'pink' : 'blue'}>
                            </Badge>
                        </SmallMetric>

                        <SmallMetric
                            label="Category"
                            value={voter.category}
                        />
                    </div>
                </div>

                <RowActions
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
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
        <div className="flex justify-center gap-2">
            <button
                type="button"
                onClick={onEdit}
                className="rounded-lg p-2 text-slate-500 hover:text-white hover:bg-blue-600 cursor-pointer transition-colors"
            >
                <Edit size={16} />
            </button>

            <button
                type="button"
                onClick={onDelete}
                className="rounded-lg p-2 text-slate-500 hover:text-white hover:bg-red-600 cursor-pointer transition-colors"
            >
                <Trash2 size={16} />
            </button>
        </div>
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
        <div className="flex items-center justify-center">
            <div className="flex flex-wrap items-center gap-2">
                <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={onPreviousPage}
                    className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition-colors cursor-pointer hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                >
                    <ChevronLeft
                        size={16}
                        strokeWidth={2.4}
                    />
                    Prev
                </button>

                <div className="flex flex-wrap items-center gap-1">
                    {pages.map((item, index) => {
                        if (item === 'ellipsis') {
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
                                    'h-9 min-w-9 rounded-lg px-3 text-sm font-bold transition-colors cursor-pointer',
                                    isActive
                                        ? 'bg-blue-600 text-white'
                                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100',
                                ].join(' ')}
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
                    className="inline-flex h-9 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Next
                    <ChevronRight
                        size={16}
                        strokeWidth={2.4}
                    />
                </button>
            </div>
        </div>
    );
}

function getPaginationItems(
    currentPage: number,
    totalPages: number
): PaginationItem[] {
    if (totalPages <= 7) {
        return Array.from(
            {
                length: totalPages,
            },
            (_, index) => index + 1
        );
    }

    const pages: PaginationItem[] = [];
    const leftSibling = Math.max(currentPage - 1, 1);
    const rightSibling = Math.min(currentPage + 1, totalPages);

    pages.push(1);

    if (leftSibling > 2) {
        pages.push('ellipsis');
    }

    for (let page = leftSibling; page <= rightSibling; page++) {
        if (page !== 1 && page !== totalPages) {
            pages.push(page);
        }
    }

    if (rightSibling < totalPages - 1) {
        pages.push('ellipsis');
    }

    pages.push(totalPages);

    return pages;
}

function Badge({
    label,
    tone = 'blue',
}: {
    label: string;
    tone?: 'blue' | 'pink';
}) {
    return (
        <span
            className={[
                'px-2 py-1 text-xs font-bold rounded-md uppercase tracking-wide',
                tone === 'pink'
                    ? 'bg-pink-200 text-pink-700'
                    : 'bg-blue-200 text-blue-700'
            ].join(' ')}
        >
            {label}
        </span>
    );
}

function getInitials(name: string) {
    return name
        .split(' ')
        .map(part => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
}

function SmallMetric({
    label,
    value,
    children,
}: {
    label: string;
    value?: string;
    children?: ReactNode;
}) {
    return (
        <div className="rounded-lg bg-slate-100 border border-slate-200 px-3 py-1.5">
            <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                {label}
            </p>

            <div className="mt-0.5 text-base font-semibold text-slate-900">
                {children || value}
            </div>
        </div>
    );
}
