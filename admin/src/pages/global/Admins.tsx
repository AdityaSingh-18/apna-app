import { useState } from 'react';

import { motion } from 'framer-motion';

import { Plus } from 'lucide-react';

import { useAdmins } from '@/hooks/global/useAdmins';

import { PageHeader } from '@/components/ui/PageHeader';
import { StatsCard } from '@/components/ui/StatsCard';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';

import { AdminsTable } from '@/components/global/admins/AdminsTable';
import { PendingAdminTable } from '@/components/global/admins/PendingAdminTable';
import { AddAdminModal } from '@/components/global/admins/AddAdminModal';

import { DeleteModal } from '@/components/ui/DeleteModal';

import type { Admin, DeleteModalState } from '@/types';
import type { PendingAdmin } from '@/types/admins';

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
    const [deleteModal, setDeleteModal] = useState<
        (DeleteModalState & {
            type: 'admin' | 'pending-admin';
        }) | null
    >(null);

    async function handleDelete() {
        if (!deleteModal) return;

        try {
            if (deleteModal.type === 'admin') {
                await deleteAdmin(deleteModal.id);
            } else {
                await deletePendingAdmin(deleteModal.id);
            }
        } catch (err) {
            console.error('Delete failed', err);
        }

        setDeleteModal(null);
    }

    return (
        <>
            <motion.div
                variants={staggerAnimation}
                initial="hidden"
                animate="show"
                className="space-y-12 mb-10"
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
                                icon={Plus}
                                bgColor="blue"
                                onClick={() => setShowAddAdminModal(true)}
                            />
                        }
                    />

                    <AdminsTable
                        admins={admins}
                        onDelete={(admin: Admin) =>
                            setDeleteModal({
                                id: admin.id,
                                title: admin.name,
                                type: 'admin',
                            })
                        }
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
                        onDelete={(admin: PendingAdmin) =>
                            setDeleteModal({
                                id: admin.id,
                                title: admin.email,
                                type: 'pending-admin',
                            })
                        }
                    />
                </motion.div>
            </motion.div>

            <AddAdminModal
                open={showAddAdminModal}
                onClose={() => setShowAddAdminModal(false)}
                onSave={addNewAdmin}
            />

            <DeleteModal
                modal={deleteModal}
                itemType={
                    deleteModal?.type === 'pending-admin'
                        ? 'Pending Admin'
                        : 'Admin'
                }
                onClose={() => setDeleteModal(null)}
                onDelete={handleDelete}
            />
        </>
    );
};
