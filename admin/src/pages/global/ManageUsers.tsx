import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { fadeUpAnimation, staggerAnimation } from "@/lib/animation";

import { PageHeader } from "@/components/ui/PageHeader";
import { StatsCard } from "@/components/ui/StatsCard";
import { UsersManager } from "@/components/global/manage-users/UsersManager";
import { ManageUsersModals } from "@/components/global/manage-users/UsersManagerModal";

import { useManageUsers } from "@/hooks/global/useManageUsers";

export const ManageUsers = () => {
    const navigate = useNavigate();

    const {
        stats,
        loading,
        users,
        recentUsers,
        searchQuery,
        setSearchQuery,
        modal,
        openAddModal,
        openEditModal,
        openDeleteModal,
        closeModal,
        createUser,
        updateUser,
        deleteUser,
    } = useManageUsers();

    return (
        <motion.div
            variants={staggerAnimation}
            initial="hidden"
            animate="show"
            className="space-y-8"
        >
            <motion.div variants={fadeUpAnimation}>
                <PageHeader
                    eyebrow="User Management"
                    title="Manage Users"
                    description="Add, update, and oversee all registered users across the platform."
                />
                <StatsCard statsData={stats} loading={loading} />
            </motion.div>

            <motion.section variants={fadeUpAnimation}>
                <UsersManager
                    users={users}
                    recentUsers={recentUsers}
                    loading={loading}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    onAddUser={openAddModal}
                    onEditUser={openEditModal}
                    onDeleteUser={openDeleteModal}
                    onViewUser={user => navigate(`/admin/${user.id}`)}
                />
            </motion.section>

            <ManageUsersModals
                modal={modal}
                onClose={closeModal}
                onSaveUser={
                    modal?.type === "user" && modal.mode === "add"
                        ? createUser
                        : updateUser
                }
                onDeleteUser={deleteUser}
            />
        </motion.div>
    );
};
