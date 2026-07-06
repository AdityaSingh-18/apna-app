import {
    useCallback,
    useEffect,
    useState,
} from 'react';

import {
    ShieldCheck,
    ShieldOff,
    Mail,
    UsersRound,
} from 'lucide-react';

import { adminsApi } from '@/api/global/adminsApi';

import type { Admin } from '@/types/index';
import type { PendingAdmin } from '@/types/admins';

const defaultStats = [
    {
        title: 'Total Admins',
        value: '0',
        subtext: 'Registered admins',
        icon: UsersRound,
        textColor: 'text-blue-500',
        borderColor: 'border-blue-500',
    },
    {
        title: 'Active',
        value: '0',
        subtext: 'Currently active',
        icon: ShieldCheck,
        textColor: 'text-green-500',
        borderColor: 'border-green-500',
    },
    {
        title: 'Inactive',
        value: '0',
        subtext: 'Disabled accounts',
        icon: ShieldOff,
        textColor: 'text-red-500',
        borderColor: 'border-red-500',
    },
    {
        title: 'Pending Admins',
        value: '0',
        subtext: 'New Admins not registered yet',
        icon: Mail,
        textColor: 'text-amber-500',
        borderColor: 'border-amber-500',
    },
];

export const useAdmins = () => {
    const [loading, setLoading] = useState(true);

    const [stats, setStats] = useState(defaultStats);
    const [admins, setAdmins] = useState<Admin[]>([]);
    const [pendingAdmin, setPendingAdmin] = useState<PendingAdmin[]>([]);

    const fetchData = useCallback(async () => {
        try {
            setLoading(true);

            const [
                statsRes,
                adminsRes,
                pendingAdminsRes,
            ] = await Promise.all([
                adminsApi.getAdminsStats(),
                adminsApi.getAdmins(),
                adminsApi.getPendingAdmin(),
            ]);

            const {
                totalAdmins,
                activeAdmins,
                inactiveAdmins,
                pendingAdmins,
            } = statsRes.result;
            
            setStats([
                {
                    title: 'Total Admins',
                    value: String(totalAdmins),
                    subtext: 'Registered admins',
                    icon: UsersRound,
                    textColor: 'text-blue-500',
                    borderColor: 'border-blue-500',
                },
                {
                    title: 'Active',
                    value: String(activeAdmins),
                    subtext: 'Currently active',
                    icon: ShieldCheck,
                    textColor: 'text-green-500',
                    borderColor: 'border-green-500',
                },
                {
                    title: 'Inactive',
                    value: String(inactiveAdmins),
                    subtext: 'Disabled accounts',
                    icon: ShieldOff,
                    textColor: 'text-red-500',
                    borderColor: 'border-red-500',
                },
                {
                    title: 'Pending Admins',
                    value: String(pendingAdmins),
                    subtext: 'New Admins not registered yet',
                    icon: Mail,
                    textColor: 'text-amber-500',
                    borderColor: 'border-amber-500',
                },
            ]);

            setAdmins(adminsRes.result);
            setPendingAdmin(pendingAdminsRes.result);
        }
        finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const updateAdminStatus = async (
        admin: Admin
    ) => {
        await adminsApi.updateAdminStatus(
            admin.id,
            admin.status === 'Active'
                ? 'Inactive'
                : 'Active'
        );

        await fetchData();
    };

    const deleteAdmin = async (
        id: number
    ) => {
        await adminsApi.deleteAdmin(id);
        await fetchData();
    };

    const addNewAdmin = async (
        email: string
    ) => {
        await adminsApi.addNewAdmin(email);
        await fetchData();
    };

    const updatePendingAdmin = async (
        id: number,
        email: string
    ) => {
        await adminsApi.updatePendingAdmin(
            id,
            email
        );

        await fetchData();
    };

    const deletePendingAdmin = async (
        id: number
    ) => {
        await adminsApi.deletePendingAdmin(id);
        await fetchData();
    };

    return {
        loading,
        stats,

        admins,
        updateAdminStatus,
        deleteAdmin,

        addNewAdmin,
        pendingAdmin,
        updatePendingAdmin,
        deletePendingAdmin,
    };
};
