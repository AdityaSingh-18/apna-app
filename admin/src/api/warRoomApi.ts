import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

export const warRoomApi = {
    getTopIssue: async () => {
        const { data } = await axios.get(
            `${API_URL}/war-room/top-issue-percentage`,
        );

        return data;
    },

    getHighPriorityIssues: async () => {
        const { data } = await axios.get(
            `${API_URL}/war-room/high-priority-issues-count`,
        );

        return data;
    },
    
    getActiveStrategy: async () => {
        const { data } = await axios.get(
            `${API_URL}/war-room/active-strategies-count`,
        );

        return data;
    },

    getAvgProgress: async () => {
        const { data } = await axios.get(
            `${API_URL}/war-room/avg-progress-percentage`,
        );

        return data;
    },

    
    getIssues: async () => {
        const { data } = await axios.get(
            `${API_URL}/war-room/issues`,
        );
        return data;
    },

    createIssue: async (payload: any) => {
        const { data } = await axios.post(
            `${API_URL}/war-room/issues`,
            payload,
        );
        return data;
    },

    updateIssue: async (id: number, payload: any) => {
        const { data } = await axios.put(
            `${API_URL}/war-room/issues/${id}`,
            payload,
        );
        return data;
    },

    deleteIssue: async (id: number) => {
        const { data } = await axios.delete(
            `${API_URL}/war-room/issues/${id}`,
        );
        return data;
    },


    getStrategies: async () => {
        const { data } = await axios.get(
            `${API_URL}/war-room/strategies`,
        );
        return data;
    },

    createStrategy: async (payload: any) => {
        const { data } = await axios.post(
            `${API_URL}/war-room/strategies`,
            payload,
        );
        return data;
    },

    updateStrategy: async (id: number, payload: any) => {
        const { data } = await axios.put(
            `${API_URL}/war-room/strategies/${id}`,
            payload,
        );
        return data;
    },

    deleteStrategy: async (id: number) => {
        const { data } = await axios.delete(
            `${API_URL}/war-room/strategies/${id}`,
        );
        return data;
    },
};