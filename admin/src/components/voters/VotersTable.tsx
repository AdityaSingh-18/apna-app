import { 
    useEffect, 
    useMemo, 
    useState, 
    type ReactNode 
} from "react";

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

const PAGE_SIZE = 10;
const MIN_ALLOWED_AGE = 18;
const MAX_ALLOWED_AGE = 100;

type VotersTableProps = {
    voters: Voter[];
    onFilteredVotersChange: (voters: Voter[]) => void;
    onAddVoter: () => void;
    onUploadXls: () => void;
    onEdit: (voter: Voter) => void;
    onDelete: (voter: Voter) => void;
};

const genderOptions: GenderFilter[] = ["All", "M", "F"];
const categoryOptions: CategoryFilter[] = ["All", "GEN", "OBC", "SC", "ST"];

export const VotersTable = ({
    voters,
    onFilteredVotersChange,
    onAddVoter,
    onUploadXls,
    onEdit,
    onDelete,
}: VotersTableProps) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [genderFilter, setGenderFilter] = useState<GenderFilter>("All");
    const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("All");
    const [minAge, setMinAge] = useState("");
    const [maxAge, setMaxAge] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const filteredVoters = useMemo(() => {
        const normalizedSearch = searchQuery.trim().toLowerCase();

        return voters.filter((voter) => {
            const matchesSearch =
                !normalizedSearch ||
                voter.name.toLowerCase().includes(normalizedSearch) ||
                voter.contact.toLowerCase().includes(normalizedSearch) ||
                voter.address.toLowerCase().includes(normalizedSearch) ||
                voter.category.toLowerCase().includes(normalizedSearch);

            const matchesGender =
                genderFilter === "All" || voter.gender === genderFilter;

            const matchesCategory =
                categoryFilter === "All" || voter.category === categoryFilter;

            const matchesAge = matchesAgeRange(voter.age, minAge, maxAge);

            return (
                matchesSearch && matchesGender && matchesCategory && matchesAge
            );
        });
    }, [categoryFilter, genderFilter, maxAge, minAge, searchQuery, voters]);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredVoters.length / PAGE_SIZE),
    );

    const paginatedVoters = useMemo(() => {
        const startIndex = (currentPage - 1) * PAGE_SIZE;
        return filteredVoters.slice(startIndex, startIndex + PAGE_SIZE);
    }, [currentPage, filteredVoters]);

    const hasFilters =
        genderFilter !== "All" ||
        categoryFilter !== "All" ||
        Boolean(minAge || maxAge);

    useEffect(() => {
        onFilteredVotersChange(filteredVoters);
    }, [filteredVoters, onFilteredVotersChange]);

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

    function handleGenderChange(value: GenderFilter) {
        setGenderFilter(value);
        resetPage();
    }

    function handleCategoryChange(value: CategoryFilter) {
        setCategoryFilter(value);
        resetPage();
    }

    function handleMinAgeChange(value: string) {
        setMinAge(value.replace(/[^0-9]/g, ""));
        resetPage();
    }

    function handleMaxAgeChange(value: string) {
        setMaxAge(value.replace(/[^0-9]/g, ""));
        resetPage();
    }

    function handleClearFilters() {
        setGenderFilter("All");
        setCategoryFilter("All");
        setMinAge("");
        setMaxAge("");
        resetPage();
    }

    function goToPage(page: number) {
        setCurrentPage(page);
    }

    function goToPreviousPage() {
        setCurrentPage((page) => Math.max(1, page - 1));
    }

    function goToNextPage() {
        setCurrentPage((page) => Math.min(totalPages, page + 1));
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
                                handleGenderChange(value as GenderFilter)
                            }
                        />

                        <FilterSelect
                            label="Category"
                            value={categoryFilter}
                            options={categoryOptions}
                            onChange={(value) =>
                                handleCategoryChange(value as CategoryFilter)
                            }
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        <FilterInput
                            label="Min Age"
                            value={minAge}
                            placeholder="18"
                            onChange={handleMinAgeChange}
                        />

                        <FilterInput
                            label="Max Age"
                            value={maxAge}
                            placeholder="100"
                            onChange={handleMaxAgeChange}
                        />
                    </div>
                </div>

                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <p className="text-sm font-semibold text-slate-700">
                        {filteredVoters.length} records found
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
                            currentPage={currentPage}
                            totalPages={totalPages}
                            onPreviousPage={goToPreviousPage}
                            onNextPage={goToNextPage}
                            onPageChange={goToPage}
                        />
                    </div>
                </div>

                <div className="block divide-y divide-slate-300 md:hidden">
                    {paginatedVoters.length > 0 ? (
                        paginatedVoters.map((voter) => (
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
                    <div className="overflow-x-auto border border-slate-200 my-4 rounded-lg">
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
                            {voters.length > 0 ?
                                <tbody className="h-full text-sm">
                                    {paginatedVoters.length > 0 ? (
                                        paginatedVoters.map((voter, i) => (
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
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPreviousPage={goToPreviousPage}
                    onNextPage={goToNextPage}
                    onPageChange={goToPage}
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

function matchesAgeRange(age: number, minAge: string, maxAge: string) {
    const rawMin = minAge ? Number(minAge) : MIN_ALLOWED_AGE;
    const rawMax = maxAge ? Number(maxAge) : MAX_ALLOWED_AGE;

    const min = Math.max(rawMin, MIN_ALLOWED_AGE);
    const max = Math.min(rawMax, MAX_ALLOWED_AGE);

    const lower = Math.min(min, max);
    const upper = Math.max(min, max);

    return age >= lower && age <= upper;
}
