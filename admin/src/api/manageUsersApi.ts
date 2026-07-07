import axios from 'axios';
import type { User } from '@/types/users';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export const usersApi = {
    getUserStats: async () => {
        const { data } = await axios.get(
            `${BACKEND_URL}/users/stats`,
        );
        return data;
    },

    getUsers: async (search?: string) => {
        const { data } = await axios.get(`${BACKEND_URL}/users`, {
            params: search ? { search } : undefined,
        });
        return data;
    },

    createUser: async (payload: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => {
        const { data } = await axios.post(
            `${BACKEND_URL}/users`,
            payload,
        );
        return data;
    },

    updateUser: async (id: number, payload: Partial<Omit<User, 'id' | 'createdAt' | 'updatedAt'>>) => {
        const { data } = await axios.put(
            `${BACKEND_URL}/users/${id}`,
            payload,
        );
        return data;
    },

    deleteUser: async (id: number) => {
        const { data } = await axios.delete(
            `${BACKEND_URL}/users/${id}`,
        );
        return data;
    },
};
