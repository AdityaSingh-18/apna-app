import { useMemo, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { votersData } from "@/data/votersData";
import { VoterDeleteModal } from "@/components/voters/VoterDeleteModal";
import { VoterFormModal } from "@/components/voters/VoterFormModal";
import { VoterUploadModal } from "@/components/voters/VoterUploadModal";
import { VotersCharts } from "@/components/voters/VotersCharts";
import { VotersKpi } from "@/components/voters/VotersKpi";
import { VotersTable } from "@/components/voters/VotersTable";
import type {
    CategoryFilter,
    GenderFilter,
    Voter,
    VoterDeleteModalState,
    VoterFormModalState,
} from "../types/voters";

const PAGE_SIZE = 10;
const MIN_ALLOWED_AGE = 18;
const MAX_ALLOWED_AGE = 100;

const sectionAnimation: Variants = {
    hidden: { opacity: 0, y: 14 },
    show: { opacity: 1, y: 0 },
};

export function Voters() {
    const [voters, setVoters] = useState<Voter[]>(votersData);
    const [searchQuery, setSearchQuery] = useState("");
    const [genderFilter, setGenderFilter] = useState<GenderFilter>("All");
    const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("All");
    const [minAge, setMinAge] = useState("");
    const [maxAge, setMaxAge] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [formModal, setFormModal] = useState<VoterFormModalState>(null);
    const [deleteModal, setDeleteModal] = useState<VoterDeleteModalState>(null);
    const [showUploadModal, setShowUploadModal] = useState(false);

    const filteredVoters = useMemo(() => {
        const normalizedSearch = searchQuery.trim().toLowerCase();
        return voters.filter((voter) => {
            const matchesSearch =
                !normalizedSearch ||
                voter.name.toLowerCase().includes(normalizedSearch) ||
                voter.contact.toLowerCase().includes(normalizedSearch) ||
                voter.address.toLowerCase().includes(normalizedSearch) ||
                voter.category.toLowerCase().includes(normalizedSearch) ||
                voter.boothNumber.toLowerCase().includes(normalizedSearch);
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
        setMinAge(onlyNumbers(value));
        resetPage();
    }

    function handleMaxAgeChange(value: string) {
        setMaxAge(onlyNumbers(value));
        resetPage();
    }

    function handleClearFilters() {
        setGenderFilter("All");
        setCategoryFilter("All");
        setMinAge("");
        setMaxAge("");
        resetPage();
    }

    function handleSaveVoter(voter: Voter) {
        if (formModal?.mode === "edit") {
            setVoters((current) =>
                current.map((item) => (item.id === voter.id ? voter : item)),
            );
        } else {
            setVoters((current) => [{ ...voter, id: Date.now() }, ...current]);
        }
        resetPage();
        setFormModal(null);
    }

    function handleDeleteVoter() {
        if (!deleteModal) return;
        setVoters((current) =>
            current.filter((voter) => voter.id !== deleteModal.id),
        );
        resetPage();
        setDeleteModal(null);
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
        <>
            <div className="space-y-4">
                <motion.div
                    initial="hidden"
                    animate="show"
                    variants={sectionAnimation}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col gap-1"
                >
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                        Voters Database
                    </h1>
                    <p className="text-sm text-slate-500">
                        Voter records, filters, categories and booth mapping.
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
                    <VotersKpi voters={voters} />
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
                    <VotersTable
                        voters={paginatedVoters}
                        currentPage={currentPage}
                        totalPages={totalPages}
                        totalRecords={filteredVoters.length}
                        searchQuery={searchQuery}
                        genderFilter={genderFilter}
                        categoryFilter={categoryFilter}
                        minAge={minAge}
                        maxAge={maxAge}
                        onSearchChange={handleSearchChange}
                        onGenderChange={handleGenderChange}
                        onCategoryChange={handleCategoryChange}
                        onMinAgeChange={handleMinAgeChange}
                        onMaxAgeChange={handleMaxAgeChange}
                        onClearFilters={handleClearFilters}
                        onAddVoter={() => setFormModal({ mode: "add" })}
                        onUploadXls={() => setShowUploadModal(true)}
                        onPageChange={goToPage}
                        onPreviousPage={goToPreviousPage}
                        onNextPage={goToNextPage}
                        onEdit={(voter) =>
                            setFormModal({ mode: "edit", voter })
                        }
                        onDelete={(voter) =>
                            setDeleteModal({ id: voter.id, name: voter.name })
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
                    <VotersCharts voters={filteredVoters} />
                </motion.section>
            </div>

            <VoterFormModal
                modal={formModal}
                onClose={() => setFormModal(null)}
                onSave={handleSaveVoter}
            />
            <VoterUploadModal
                open={showUploadModal}
                onClose={() => setShowUploadModal(false)}
            />
            <VoterDeleteModal
                modal={deleteModal}
                onClose={() => setDeleteModal(null)}
                onDelete={handleDeleteVoter}
            />
        </>
    );
}

function onlyNumbers(value: string) {
    return value.replace(/[^0-9]/g, '');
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
