import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

export const dashboardApi = {
    getTotalVoters: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/total-voters`,
        );

        return data;
    },

    getTotalBooths: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/total-booths`,
        );

        return data;
    },

    getCriticalBooths: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/critical-booths`,
        );

        return data;
    },

    getPublicMood: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/public-mood`,
        );

        return data;
    },

    getVoterCategoryData: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/voter-category`,
        );

        return data;
    },

    getTurnoutByRegionData: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/turnout-region`,
        );

        return data;
    },

    getTopIssues: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/issues`,
        );

        return data;
    },

    getTopStrategies: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/strategies`,
        );

        return data;
    },

    getCriticalBoothList: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/booths/critical-list`,
        );

        return data;
    },

    getBoothStatusData: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/booths/status`,
        );

        return data;
    },

    getBoothPerformanceData: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/booths/performance`,
        );

        return data;
    },

    getSentimentBreakdown: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/sentiment/breakdown`,
        );
        return data;
    },

    getTrendingTopics: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/sentiment/trending`,
        );
        return data;
    },
};

