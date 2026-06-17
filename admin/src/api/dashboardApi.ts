import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

export const dashboardApi = {
    getDashboardStats: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/stats`
        );

        return data;
    },
    
    getVotersCategoryData: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/voters-category`,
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
            `${API_URL}/dashboard/top-issues`,
        );

        return data;
    },

    getTopStrategies: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/top-strategies`,
        );

        return data;
    },
    
    getBoothStatusData: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/booths/booth-status`,
        );

        return data;
    },

    getBoothPerformanceData: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/booths/booth-performance`,
        );

        return data;
    },

    getCriticalBoothsData: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/booths/critical-booths`,
        );

        return data;
    },

    getSentimentBreakdown: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/sentiments/sentiment-breakdown`,
        );
        return data;
    },

    getTrendingTopics: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/sentiments/trending-topics`,
        );
        return data;
    },
};

