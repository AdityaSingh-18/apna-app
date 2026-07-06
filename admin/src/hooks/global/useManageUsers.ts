import { useEffect, useState, useCallback } from 'react';
import { Users, UserCheck, UserX, CalendarPlus } from 'lucide-react';

import { usersApi } from '@/api/global/manageUsersApi';
import type {
    User,
    ManageUsersModalState,
} from '@/types/users';

const defaultUserStats = [
    {
        title: 'Total Users',
        value: '0',
        subtext: 'Registered on platform',
        icon: Users,
        textColor: 'text-blue-500',
        borderColor: 'border-blue-500',
    },
    {
        title: 'Active Users',
        value: '0',
        subtext: 'Currently active',
        icon: UserCheck,
        textColor: 'text-green-500',
        borderColor: 'border-green-500',
    },
    {
        title: 'Inactive Users',
        value: '0',
        subtext: 'Marked inactive',
        icon: UserX,
        textColor: 'text-red-500',
        borderColor: 'border-red-500',
    },
    {
        title: 'New This Month',
        value: '0',
        subtext: 'Joined in current month',
        icon: CalendarPlus,
        textColor: 'text-amber-500',
        borderColor: 'border-amber-500',
    },
];

export const useManageUsers = () => {
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState(defaultUserStats);
    const [users, setUsers] = useState<User[]>([]);
    const [recentUsers, setRecentUsers] = useState<User[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [modal, setModal] = useState<ManageUsersModalState>(null);

    const fetchUsers = useCallback(async (search?: string) => {
        try {
            setLoading(true);

            const [userStats, usersRes] = await Promise.all([
                usersApi.getUserStats(),
                usersApi.getUsers(search),
            ]);

            const { totalUsers, activeUsers, inactiveUsers, newThisMonth } =
                userStats.result;

            setStats([
                {
                    title: 'Total Users',
                    value: String(totalUsers),
                    subtext: 'Registered on platform',
                    icon: Users,
                    textColor: 'text-blue-500',
                    borderColor: 'border-blue-500',
                },
                {
                    title: 'Active Users',
                    value: String(activeUsers),
                    subtext: 'Currently active',
                    icon: UserCheck,
                    textColor: 'text-green-500',
                    borderColor: 'border-green-500',
                },
                {
                    title: 'Inactive Users',
                    value: String(inactiveUsers),
                    subtext: 'Marked inactive',
                    icon: UserX,
                    textColor: 'text-red-500',
                    borderColor: 'border-red-500',
                },
                {
                    title: 'New This Month',
                    value: String(newThisMonth),
                    subtext: 'Joined in current month',
                    icon: CalendarPlus,
                    textColor: 'text-amber-500',
                    borderColor: 'border-amber-500',
                },
            ]);

            setUsers(usersRes.result);
        } catch (err) {
            console.error('ManageUsers fetch error:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchUsers(searchQuery || undefined);
        }, 400);

        return () => clearTimeout(timer);
    }, [searchQuery, fetchUsers]);

    const trackRecentUser = useCallback((user: User) => {
        setRecentUsers(prev => {
            const filtered = prev.filter(u => u.id !== user.id);
            return [user, ...filtered].slice(0, 5);
        });
    }, []);

    const openAddModal = () => {
        setModal({ type: 'user', mode: 'add' });
    };

    const openEditModal = (user: User) => {
        trackRecentUser(user);
        setModal({ type: 'user', mode: 'edit', user });
    };

    const openDeleteModal = (user: User) => {
        trackRecentUser(user);
        setModal({ type: 'delete', user });
    };

    const closeModal = () => {
        setModal(null);
    };

    const createUser = async (payload: User) => {
        const { id, createdAt, updatedAt, ...rest } = payload;
        await usersApi.createUser(rest);
        await fetchUsers(searchQuery || undefined);
    };

    const updateUser = async (payload: User) => {
        const { id, createdAt, updatedAt, ...rest } = payload;
        await usersApi.updateUser(id, rest);
        await fetchUsers(searchQuery || undefined);
    };

    const deleteUser = async () => {
        if (modal?.type !== 'delete') return;
        await usersApi.deleteUser(modal.user.id);
        setRecentUsers(prev => prev.filter(u => u.id !== modal.user.id));
        await fetchUsers(searchQuery || undefined);
    };

    return {
        loading,
        stats,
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
    };
};
