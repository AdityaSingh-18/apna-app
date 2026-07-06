import axios from 'axios';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export const warRoomApi = {
    getWarRoomStats: async () => {
        const { data } = await axios.get(
            `${BACKEND_URL}/war-room/stats`,
        );

        return data;
    },

    getIssues: async () => {
        const { data } = await axios.get(
            `${BACKEND_URL}/war-room/issues`,
        );
        return data;
    },

    createIssue: async (payload: any) => {
        const { data } = await axios.post(
            `${BACKEND_URL}/war-room/issues`,
            payload,
        );
        return data;
    },

    updateIssue: async (id: number, payload: any) => {
        const { data } = await axios.put(
            `${BACKEND_URL}/war-room/issues/${id}`,
            payload,
        );
        return data;
    },

    deleteIssue: async (id: number) => {
        const { data } = await axios.delete(
            `${BACKEND_URL}/war-room/issues/${id}`,
        );
        return data;
    },


    getStrategies: async () => {
        const { data } = await axios.get(
            `${BACKEND_URL}/war-room/strategies`,
        );
        return data;
    },

    createStrategy: async (payload: any) => {
        const { data } = await axios.post(
            `${BACKEND_URL}/war-room/strategies`,
            payload,
        );
        return data;
    },

    updateStrategy: async (id: number, payload: any) => {
        const { data } = await axios.put(
            `${BACKEND_URL}/war-room/strategies/${id}`,
            payload,
        );
        return data;
    },

    deleteStrategy: async (id: number) => {
        const { data } = await axios.delete(
            `${BACKEND_URL}/war-room/strategies/${id}`,
        );
        return data;
    },
};
