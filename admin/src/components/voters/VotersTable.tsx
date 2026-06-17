import { type ReactNode } from "react";

import { motion } from "framer-motion";

import {
    MapPin,
    Phone,
    Plus,
    Search,
    Upload,
    UserPlus,
    UserRoundX,
} from "lucide-react";

import { SectionHeader } from "../ui/SectionHeader";
import { Button } from "../ui/Button";
import { Panel } from "../ui/Panel";
import { FilterInput } from "../ui/FilterInput";
import { FilterSelect } from "../ui/FilterSelect";
import { ActionButtons } from "../ui/ActionButtons";
import { Badge } from "../ui/Badge";
import { Pagination } from "../ui/Pagination";
import { EmptyState } from "../ui/EmptyState";

import { getInitials } from "@/utils/index";
import type { CategoryFilter, GenderFilter, Voter } from "@/types/voters";

type VotersTableProps = {
    voters: Voter[];

    page: number;
    total: number;
    totalPages: number;
    onPageChange: (page: number) => void;

    searchQuery: string;
    onSearchChange: (value: string) => void;

    genderFilter: GenderFilter;
    onGenderChange: (value: GenderFilter) => void;

    categoryFilter: CategoryFilter;
    onCategoryChange: (value: CategoryFilter) => void;

    minAge: string;
    onMinAgeChange: (value: string) => void;

    maxAge: string;
    onMaxAgeChange: (value: string) => void;

    onAddVoter: () => void;
    onUploadXls: () => void;
    onEdit: (voter: Voter) => void;
    onDelete: (voter: Voter) => void;
};

const genderOptions: GenderFilter[] = ["All", "M", "F"];
const categoryOptions: CategoryFilter[] = ["All", "GEN", "OBC", "SC", "ST"];

export const VotersTable = ({
    voters,

    page,
    total,
    totalPages,
    onPageChange,

    searchQuery,
    onSearchChange,

    genderFilter,
    onGenderChange,

    categoryFilter,
    onCategoryChange,

    minAge,
    onMinAgeChange,

    maxAge,
    onMaxAgeChange,

    onAddVoter,
    onUploadXls,
    onEdit,
    onDelete,
}: VotersTableProps) => {

    const hasFilters =
        genderFilter !== "All" ||
        categoryFilter !== "All" ||
        Boolean(minAge || maxAge);

    function handleSearchChange(value: string) {
        onSearchChange(value);
        resetPage();
    }

    function handleGenderFilterChange(value: GenderFilter) {
        onGenderChange(value);
        resetPage();
    }

    function handleCategoryFilterChange(value: CategoryFilter) {
        onCategoryChange(value);
        resetPage();
    }

    function handleMinAgeFilterChange(value: string) {
        onMinAgeChange(value.replace(/[^0-9]/g, ""));
        resetPage();
    }

    function handleMaxAgeFilterChange(value: string) {
        onMaxAgeChange(value.replace(/[^0-9]/g, ""));
        resetPage();
    }
    
    function resetPage() {
        onPageChange(1);
    }

    function handleClearFilters() {
        onSearchChange("");
        onGenderChange("All");
        onCategoryChange("All");
        onMinAgeChange("");
        onMaxAgeChange("");

        resetPage();
    }

    return (
        <section>
            <SectionHeader
                title="Voter Records"
                description="Search, filter, add and manage voter records."
                border="border-blue-500"
                action={
                    <>
                        <Button
                            label="Upload XLS"
                            icon={Upload}
                            onClick={onUploadXls}
                            bgColor="green"
                        />

                        <Button
                            label="Add Voters"
                            icon={Plus}
                            onClick={onAddVoter}
                            bgColor="blue"
                        />
                    </>
                }
            />

            <Panel>
                <div className="grid md:grid-cols-4 gap-3">
                    <label className="md:col-span-2 block">
                        <span className="px-2 text-xs font-bold uppercase tracking-tight text-slate-600">
                            Search
                        </span>
                        <div className="mt-1 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3">
                            <Search
                                size={20}
                                className="text-slate-400"
                                strokeWidth={2.5}
                            />
                            <input
                                value={searchQuery}
                                onChange={(event) =>
                                    handleSearchChange(event.target.value)
                                }
                                placeholder="Name, contact, address, category or booth"
                                className="h-10 min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                            />
                        </div>
                    </label>

                    <div className="grid grid-cols-2 gap-3">
                        <FilterSelect
                            label="Gender"
                            value={genderFilter}
                            options={genderOptions}
                            onChange={(value) =>
                                handleGenderFilterChange(
                                    value as GenderFilter
                                )
                            }
                        />

                        <FilterSelect
                            label="Category"
                            value={categoryFilter}
                            options={categoryOptions}
                            onChange={(value) =>
                                handleCategoryFilterChange(
                                    value as CategoryFilter
                                )
                            }
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <FilterInput
                            label="Min Age"
                            value={minAge}
                            placeholder="18"
                            onChange={handleMinAgeFilterChange}
                        />

                        <FilterInput
                            label="Max Age"
                            value={maxAge}
                            placeholder="100"
                            onChange={handleMaxAgeFilterChange}
                        />
                    </div>
                </div>

                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <p className="text-sm font-semibold text-slate-700">
                        {total} records found
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-3">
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
                            currentPage={page}
                            totalPages={totalPages}
                            onPreviousPage={() => onPageChange(page - 1)}
                            onNextPage={() => onPageChange(page + 1)}
                            onPageChange={onPageChange}
                        />
                    </div>
                </div>

                <div className="block divide-y divide-slate-300 md:hidden">
                    {total > 0 ? (
                        voters.map((voter) => (
                            <MobileVoterCard
                                key={voter.id}
                                voter={voter}
                                onEdit={() => onEdit(voter)}
                                onDelete={() => onDelete(voter)}
                            />
                        ))
                    ) : (
                        <EmptyState 
                            text="No Voters found"
                            subtext="Try changing the search keyword or removing some filters."
                            icon={UserPlus}     
                        />
                    )}
                </div>

                <div className="hidden md:block">
                    <div className="overflow-x-auto border border-slate-200 my-4 min-h-100 rounded-lg">
                        <table className="w-full min-w-[860px] text-center py-4">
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
                            {total > 0 ?
                                <tbody className="text-sm">
                                    {voters.length > 0 ? (
                                        voters.map((voter, i) => (
                                            <tr
                                                key={voter.id}
                                                className="group transition-colors hover:bg-slate-50"
                                            >
                                                <td className="font-semibold text-slate-600 py-3">
                                                    {i + 1}
                                                </td>
                                                <td className="py-3">
                                                    <div className="flex min-w-0 items-center gap-3">
                                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-600">
                                                            {getInitials(voter.name)}
                                                        </div>
                                                        <p className="min-w-0 truncate font-semibold text-gray-900">
                                                            {voter.name}
                                                        </p>
                                                    </div>
                                                </td>
                                                <td className="whitespace-nowrap font-semibold text-slate-700">
                                                    {voter.age}
                                                </td>
                                                <td className="whitespace-nowrap">
                                                    <Badge
                                                        label={voter.gender}
                                                        tone={
                                                            voter.gender === "F"
                                                                ? "pink"
                                                                : "blue"
                                                        }
                                                    />
                                                </td>
                                                <td>
                                                    <p className="truncate font-medium text-slate-600">
                                                        {voter.contact}
                                                    </p>
                                                </td>
                                                <td>
                                                    <p className="truncate font-medium text-slate-600">
                                                        {voter.address}
                                                    </p>
                                                </td>
                                                <td className="whitespace-nowrap">
                                                    <Badge 
                                                        label={voter.category} 
                                                        tone={
                                                            voter.category === "GEN"
                                                                ? "blue"
                                                                : voter.category === "OBC"
                                                                    ? "green"
                                                                    : voter.category === "SC"
                                                                        ? "amber"
                                                                        : "red"
                                                        }
                                                    />
                                                </td>
                                                <td>
                                                    <ActionButtons
                                                        onEdit={() => onEdit(voter)}
                                                        onDelete={() => onDelete(voter)}
                                                    />
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={8}>
                                                <EmptyState 
                                                    text="No Voters found"
                                                    subtext="Try changing the search keyword or removing some filters."
                                                    icon={UserRoundX}     
                                                />
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                                : 
                                <tr>
                                    <td colSpan={8}>
                                        <EmptyState
                                            text="No Voters Added Yet"
                                            subtext="Add voters manually or upload an XLS file to start building your voter database."
                                            icon={UserPlus}
                                        />
                                    </td>
                                </tr>
                            }
                        </table>
                    </div>
                </div>

                <Pagination
                    currentPage={page}
                    totalPages={totalPages}
                    onPreviousPage={() => onPageChange(page - 1)}
                    onNextPage={() => onPageChange(page + 1)}
                    onPageChange={onPageChange}
                />
            </Panel>
        </section>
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
                ease: "easeOut",
            }}
            className="p-4 hover:bg-slate-50/70"
        >
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-[80%]">
                    <div className="flex items-center justify-start gap-2">
                        <p
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold",
                                ${voter.gender === "M"
                                    ? "bg-blue-100 text-blue-600"
                                    : "bg-pink-100 text-pink-600"
                                }
                            `}
                        >
                            {getInitials(voter.name)}
                        </p>

                        <p className="font-semibold text-slate-900">
                            {voter.name}
                        </p>
                    </div>

                    <p className="mt-2 flex items-center justify-start gap-1 text-[15px] text-slate-400">
                        <Phone size={15} strokeWidth={2.5} />
                        {voter.contact}
                    </p>

                    <p className="mt-1 flex items-center justify-start gap-1 text-[15px] text-slate-400">
                        <MapPin size={15} strokeWidth={2.5} />
                        {voter.address}
                    </p>

                    <div className="mt-4 grid grid-cols-3 gap-3">
                        <SmallMetric label="Age" value={String(voter.age)} />
                        <SmallMetric label="Gender">
                            <Badge
                                label={voter.gender}
                                tone={voter.gender === "F" ? "pink" : "blue"}
                            />
                        </SmallMetric>
                        <SmallMetric label="Category" value={voter.category} />
                    </div>
                </div>

                <ActionButtons onEdit={onEdit} onDelete={onDelete} />
            </div>
        </motion.div>
    );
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
        <div className="rounded-lg border border-slate-200 bg-slate-100 px-3 py-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {label}
            </p>
            <div className="mt-0.5 text-base font-semibold text-slate-900">
                {children || value}
            </div>
        </div>
    );
}
