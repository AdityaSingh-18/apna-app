import { useState } from 'react';

import { motion } from 'framer-motion';

import { UserPlus } from 'lucide-react';

import { useAdmins } from '@/hooks/useAdmins';

import { PageHeader } from '@/components/ui/PageHeader';
import { StatsCard } from '@/components/ui/StatsCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';

import { AdminsTable } from '@/components/admins/AdminsTable';
import { PendingAdminTable } from '@/components/admins/PendingAdminTable';
import { AddAdminModal } from '@/components/admins/AddAdminModal';

import {
    fadeUpAnimation,
    staggerAnimation,
} from '@/lib/animation';

export const Admins = () => {
    const {
        loading,
        stats,

        admins,
        pendingAdmin,

        addNewAdmin,
        deleteAdmin,
        deletePendingAdmin,
        updateAdminStatus,
    } = useAdmins();

    const [showAddAdminModal, setShowAddAdminModal] = useState(false);

    return (
        <>
            <motion.div
                variants={staggerAnimation}
                initial="hidden"
                animate="show"
                className="space-y-10"
            >
                <motion.div variants={fadeUpAnimation}>
                    <PageHeader
                        eyebrow="Administration"
                        title="Admin Management"
                        description="Manage admins, add new admins and permissions."
                    />

                    <StatsCard
                        statsData={stats}
                        loading={loading}
                    />
                </motion.div>

                <motion.div variants={fadeUpAnimation}>
                    <SectionHeader
                        title="Administrators"
                        description="Manage registered admins."
                        border="border-blue-500"
                        action={
                            <Button
                                label="Add Admin"
                                icon={UserPlus}
                                bgColor="blue"
                                onClick={() => setShowAddAdminModal(true)}
                            />
                        }
                    />

                    <AdminsTable
                        admins={admins}
                        onDelete={deleteAdmin}
                        onUpdateStatus={updateAdminStatus}
                    />
                </motion.div>

                <motion.div variants={fadeUpAnimation}>
                    <SectionHeader
                        title="Pending Admins"
                        description="New admins added but not registered yet."
                        border="border-amber-500"
                    />

                    <PendingAdminTable
                        pendingAdmin={pendingAdmin}
                        onDelete={deletePendingAdmin}
                    />
                </motion.div>
            </motion.div>

            <AddAdminModal
                open={showAddAdminModal}
                onClose={() => setShowAddAdminModal(false)}
                onSave={addNewAdmin}
            />
        </>
    );
};
