import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

export const adminsApi = {
    getAdminsStats: async () => {
        const { data } = await axios.get(
            `${API_URL}/admins/stats`
        );

        return data;
    },

    getAdmins: async () => {
        const { data } = await axios.get(
            `${API_URL}/admins`
        );

        return data;
    },

    updateAdminStatus: async (
        id: number,
        status: 'active' | 'inactive'
    ) => {
        const { data } = await axios.patch(
            `${API_URL}/admins/${id}/status`,
            { status }
        );
    
        return data;
    },

    deleteAdmin: async (id: number) => {
        const { data } = await axios.delete(
            `${API_URL}/admins/${id}`
        );

        return data;
    },
    
    addNewAdmin: async (email: string) => {
        const { data } = await axios.post(
            `${API_URL}/admins/new-admin`,
            { email }
        );

        return data;
    },

    getPendingAdmin: async () => {
        const { data } = await axios.get(
            `${API_URL}/admins/pending-admin`
        );

        return data;
    },

    updatePendingAdmin: async (
        id: number,
        email: string
    ) => {
        const { data } = await axios.patch(
            `${API_URL}/admins/pending-admin/${id}`,
            { email }
        );

        return data;
    },

    deletePendingAdmin: async (id: number) => {
        const { data } = await axios.delete(
            `${API_URL}/admins/pending-admin/${id}`
        );

        return data;
    },
};