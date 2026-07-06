import { useState } from "react";

import { motion } from "framer-motion";

import { PageHeader } from "@/components/ui/PageHeader";
import { StatsCard } from "@/components/ui/StatsCard";
import { VotersTable } from "@/components/global/voters/VotersTable";
import { VoterUploadModal } from "@/components/global/voters/VoterUploadModal";
import { VoterFormModal } from "@/components/global/voters/VoterFormModal";
import { DeleteModal } from "@/components/ui/DeleteModal";
import { VotersCharts } from "@/components/global/voters/VotersCharts";

import { fadeUpAnimation, staggerAnimation } from "@/lib/animation";

import type { Voter, VoterFormModalState } from "@/types/voters";
import type { DeleteModalState } from "@/types";

import { useVoters } from "@/hooks/global/useVoters";

export const Voters = () => {
    const {
        loading,
        stats,

        voters,
        charts,

        page,
        found,
        total,
        totalPages,
        setPage,

        searchInput,
        setSearchInput,

        gender,
        setGender,

        category,
        setCategory,

        minAge,
        setMinAge,

        maxAge,
        setMaxAge,

        createVoter,
        updateVoter,
        deleteVoter,

        uploadPreview,
        uploadProgress,
        
        previewUpload,
        uploadVoters,
    } = useVoters();

    const [formModal, setFormModal] = useState<VoterFormModalState>(null);
    const [deleteModal, setDeleteModal] = useState<DeleteModalState>(null);
    const [showUploadModal, setShowUploadModal] = useState(false);

    async function handleSaveVoter(voter: Voter) {
        try {
            if (formModal?.mode === "edit" && voter.id) {
                await updateVoter(voter.id, voter);
            } 
            else {
                await createVoter(voter);
            }
        } catch (err) {
            console.error("Save voter failed", err);
        }

        setFormModal(null);
    }

    async function handleDeleteVoter() {
        if (!deleteModal)   return;

        try {
            await deleteVoter(deleteModal.id);
        } 
        catch (err) {
            console.error("Delete voter failed", err);
        }

        setDeleteModal(null);
    }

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
                        eyebrow="Voters Intelligence"
                        title="Voters Database"
                        description="Voter records, filters, categories and booth mapping."
                    />

                    <StatsCard
                        statsData={stats}
                        loading={loading}
                    />
                </motion.div>

                <motion.section variants={fadeUpAnimation}>
                    <VotersTable
                        voters={voters}

                        page={page}
                        found={found}
                        total={total}
                        totalPages={totalPages}
                        setPage={setPage}

                        searchQuery={searchInput}
                        onSearchChange={setSearchInput}

                        genderFilter={gender}
                        onGenderChange={setGender}

                        categoryFilter={category}
                        onCategoryChange={setCategory}

                        minAge={minAge}
                        onMinAgeChange={setMinAge}

                        maxAge={maxAge}
                        onMaxAgeChange={setMaxAge}

                        onAddVoter={() =>
                            setFormModal({
                                mode: "add",
                            })
                        }
                        onUploadXls={() =>
                            setShowUploadModal(true)
                        }
                        onEdit={(voter) =>
                            setFormModal({
                                mode: "edit",
                                voter,
                            })
                        }
                        onDelete={(voter) =>
                            setDeleteModal({
                                id: voter.id,
                                title: voter.name,
                            })
                        }
                    />
                </motion.section>

                <motion.section variants={fadeUpAnimation}>
                    <VotersCharts
                        categoryData={charts.categoryData}
                        ageGroupData={charts.ageGroupData}
                    />
                </motion.section>
            </motion.div>

            <VoterFormModal
                modal={formModal}
                onClose={() => setFormModal(null)}
                onSave={handleSaveVoter}
            />

            <VoterUploadModal
                open={showUploadModal}
                onClose={() => setShowUploadModal(false)}
                preview={uploadPreview}
                uploadProgress={uploadProgress}
                onPreview={previewUpload}
                onUpload={uploadVoters}
            />

            <DeleteModal
                modal={deleteModal}
                itemType="Voter"
                onClose={() => setDeleteModal(null)}
                onDelete={handleDeleteVoter}
            />
        </>
    );
}
