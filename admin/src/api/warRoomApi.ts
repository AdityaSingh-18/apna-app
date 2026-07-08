import axios from 'axios';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export const warRoomApi = {
    getWarRoomStats: async (userId?: number) => {
        const { data } = await axios.get(
            `${BACKEND_URL}/war-room/stats`,
            {
                params: { userId },
            }
        );

        return data;
    },

    getIssues: async (userId?: number) => {
        const { data } = await axios.get(
            `${BACKEND_URL}/war-room/issues`,
            {
                params: { userId },
            }
        );

        return data;
    },

    createIssue: async (
        payload: any,
        userId?: number
    ) => {
        const { data } = await axios.post(
            `${BACKEND_URL}/war-room/issues`,
            payload,
            {
                params: { userId },
            }
        );

        return data;
    },

    updateIssue: async (
        id: number,
        payload: any,
        userId?: number
    ) => {
        const { data } = await axios.put(
            `${BACKEND_URL}/war-room/issues/${id}`,
            payload,
            {
                params: { userId },
            }
        );

        return data;
    },

    deleteIssue: async (
        id: number,
        userId?: number
    ) => {
        const { data } = await axios.delete(
            `${BACKEND_URL}/war-room/issues/${id}`,
            {
                params: { userId },
            }
        );

        return data;
    },

    getStrategies: async (userId?: number) => {
        const { data } = await axios.get(
            `${BACKEND_URL}/war-room/strategies`,
            {
                params: { userId },
            }
        );

        return data;
    },

    createStrategy: async (
        payload: any,
        userId?: number
    ) => {
        const { data } = await axios.post(
            `${BACKEND_URL}/war-room/strategies`,
            payload,
            {
                params: { userId },
            }
        );

        return data;
    },

    updateStrategy: async (
        id: number,
        payload: any,
        userId?: number
    ) => {
        const { data } = await axios.put(
            `${BACKEND_URL}/war-room/strategies/${id}`,
            payload,
            {
                params: { userId },
            }
        );

        return data;
    },

    deleteStrategy: async (
        id: number,
        userId?: number
    ) => {
        const { data } = await axios.delete(
            `${BACKEND_URL}/war-room/strategies/${id}`,
            {
                params: { userId },
            }
        );

        return data;
    },
};
