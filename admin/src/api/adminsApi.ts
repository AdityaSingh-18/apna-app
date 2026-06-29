import axios from 'axios';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export const adminsApi = {
    getAdminsStats: async () => {
        const { data } = await axios.get(
            `${BACKEND_URL}/admins/stats`
        );

        return data;
    },

    getAdmins: async () => {
        const { data } = await axios.get(
            `${BACKEND_URL}/admins`
        );

        return data;
    },

    updateAdminStatus: async (
        id: number,
        status: 'active' | 'inactive'
    ) => {
        const { data } = await axios.patch(
            `${BACKEND_URL}/admins/${id}/status`,
            { status }
        );
    
        return data;
    },

    deleteAdmin: async (id: number) => {
        const { data } = await axios.delete(
            `${BACKEND_URL}/admins/${id}`
        );

        return data;
    },
    
    addNewAdmin: async (email: string) => {
        const { data } = await axios.post(
            `${BACKEND_URL}/admins/new-admin`,
            { email }
        );

        return data;
    },

    getPendingAdmin: async () => {
        const { data } = await axios.get(
            `${BACKEND_URL}/admins/pending-admin`
        );

        return data;
    },

    updatePendingAdmin: async (
        id: number,
        email: string
    ) => {
        const { data } = await axios.patch(
            `${BACKEND_URL}/admins/pending-admin/${id}`,
            { email }
        );

        return data;
    },

    deletePendingAdmin: async (id: number) => {
        const { data } = await axios.delete(
            `${BACKEND_URL}/admins/pending-admin/${id}`
        );

        return data;
    },
};