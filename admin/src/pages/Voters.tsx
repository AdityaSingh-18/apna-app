import { useState } from "react";

import { motion } from "framer-motion";

import { BadgeCheck, Mars, UsersRound, Venus } from "lucide-react";

import { PageHeader } from "@/components/ui/PageHeader";
import { KpiCard } from "@/components/ui/KpiCard";
import { VotersTable } from "@/components/voters/VotersTable";
import { VoterUploadModal } from "@/components/voters/VoterUploadModal";
import { VoterFormModal } from "@/components/voters/VoterFormModal";
import { DeleteModal } from "@/components/ui/DeleteModal";
import { VotersCharts } from "@/components/voters/VotersCharts";

import { votersData } from "@/data/votersData";
import { fadeUpAnimation, staggerAnimation } from "@/lib/animation";

import type { Voter, VoterFormModalState } from "../types/voters";
import type { DeleteModalState } from "../types/index";

export function Voters() {
    const [voters, setVoters] = useState<Voter[]>(votersData);
    const [chartVoters, setChartVoters] = useState<Voter[]>(votersData);
    const [formModal, setFormModal] = useState<VoterFormModalState>(null);
    const [deleteModal, setDeleteModal] = useState<DeleteModalState>(null);
    const [showUploadModal, setShowUploadModal] = useState(false);

    const maleCount = voters.filter((voter) => voter.gender === "M").length;
    const femaleCount = voters.filter((voter) => voter.gender === "F").length;
    const largestCategory = getLargestCategory(voters);

    function handleSaveVoter(voter: Voter) {
        if (formModal?.mode === "edit") {
            setVoters((current) =>
                current.map((item) => (item.id === voter.id ? voter : item)),
            );
        } else {
            setVoters((current) => [
                {
                    ...voter,
                    id: Date.now(),
                },
                ...current,
            ]);
        }

        setFormModal(null);
    }

    function handleDeleteVoter() {
        if (!deleteModal) {
            return;
        }

        setVoters((current) =>
            current.filter((voter) => voter.id !== deleteModal.id),
        );
        setDeleteModal(null);
    }

    const VoterKpiData = [
        {
            title: "Total Voters",
            value: String(voters.length),
            subtext: "Current voters count",
            icon: UsersRound,
            textColor: "text-indigo-600",
            borderColor: "border-indigo-500",
        },
        {
            title: "Male Voters",
            value: String(maleCount),
            subtext: "Total male voters",
            icon: Mars,
            textColor: "text-blue-600",
            borderColor: "border-blue-500",
        },
        {
            title: "Female Voters",
            value: String(femaleCount),
            subtext: "Total female voters",
            icon: Venus,
            textColor: "text-pink-600",
            borderColor: "border-pink-500",
        },
        {
            title: "Largest Category",
            value: largestCategory,
            subtext: "Most common category",
            icon: BadgeCheck,
            textColor: "text-green-600",
            borderColor: "border-green-500",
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
                        eyebrow="Voters Intelligence"
                        title="Voters Database"
                        description="Voter records, filters, categories and booth mapping."
                    />

                    <KpiCard KpiData={VoterKpiData} />
                </motion.div>

                <motion.section variants={fadeUpAnimation}>
                    <VotersTable
                        voters={voters}
                        onFilteredVotersChange={setChartVoters}
                        onAddVoter={() => setFormModal({ mode: "add" })}
                        onUploadXls={() => setShowUploadModal(true)}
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
                    <VotersCharts voters={chartVoters} />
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

function getLargestCategory(voters: Voter[]) {
    const counts = voters.reduce<Record<string, number>>((result, voter) => {
        result[voter.category] = (result[voter.category] || 0) + 1;
        return result;
    }, {});

    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] ?? "-";
}
