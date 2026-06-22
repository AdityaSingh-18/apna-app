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

import { adminsApi } from '@/api/adminsApi';

import type {
    Admin,
    AddAdmin,
} from '@/types/admins';

const defaultStats = [
    {
        title: 'Total Admins',
        value: '0',
        subtext: 'Registered admins',
        icon: UsersRound,
        textColor: 'text-blue-600',
        borderColor: 'border-blue-500',
    },
    {
        title: 'Active',
        value: '0',
        subtext: 'Currently active',
        icon: ShieldCheck,
        textColor: 'text-green-600',
        borderColor: 'border-green-500',
    },
    {
        title: 'Inactive',
        value: '0',
        subtext: 'Disabled accounts',
        icon: ShieldOff,
        textColor: 'text-red-600',
        borderColor: 'border-red-500',
    },
    {
        title: 'Invitations',
        value: '0',
        subtext: 'Pending registration',
        icon: Mail,
        textColor: 'text-amber-600',
        borderColor: 'border-amber-500',
    },
];

export const useAdmins = () => {
    const [loading, setLoading] = useState(true);

    const [stats, setStats] = useState(defaultStats);
    const [admins, setAdmins] = useState<Admin[]>([]);
    const [addAdmin, setAddAdmin] = useState<AddAdmin[]>([]);

    const fetchData = useCallback(async () => {
        try {
            setLoading(true);

            const [
                statsRes,
                adminsRes,
                invitationsRes,
            ] = await Promise.all([
                adminsApi.getAdminsStats(),
                adminsApi.getAdmins(),
                adminsApi.getNewAdmin(),
            ]);

            setAdmins(adminsRes.result);
            setAddAdmin(invitationsRes.result);

            setStats([
                {
                    ...defaultStats[0],
                    value: String(statsRes.result.totalAdmins),
                },
                {
                    ...defaultStats[1],
                    value: String(statsRes.result.activeAdmins),
                },
                {
                    ...defaultStats[2],
                    value: String(statsRes.result.inactiveAdmins),
                },
                {
                    ...defaultStats[3],
                    value: String(statsRes.result.pendingInvitations),
                },
            ]);
        }
        finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const addNewAdmin = async (
        email: string
    ) => {
        await adminsApi.addNewAdmin(email);
        await fetchData();
    };

    const deleteNewAdmin = async (
        id: number
    ) => {
        await adminsApi.deleteNewAdmin(id);
        await fetchData();
    };

    const deleteAdmin = async (
        id: number
    ) => {
        await adminsApi.deleteAdmin(id);
        await fetchData();
    };

    const toggleAdminStatus = async (
        admin: Admin
    ) => {
        await adminsApi.updateAdminStatus(
            admin.id,
            admin.status === 'active'
                ? 'inactive'
                : 'active'
        );

        await fetchData();
    };

    return {
        loading,
        stats,

        admins,
        addAdmin,

        addNewAdmin,
        deleteAdmin,
        deleteNewAdmin,
        toggleAdminStatus,
    };
};
