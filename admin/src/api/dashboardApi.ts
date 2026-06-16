import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

export const dashboardApi = {
    getTotalVotersCount: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/total-voters-count`,
        );

        return data;
    },

    getTotalBoothsCount: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/total-booths-count`,
        );

        return data;
    },

    getCriticalBoothsCount: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/critical-booths-count`,
        );

        return data;
    },

    getPublicMoodPercentage: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/public-mood-percentage`,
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

    getCriticalBooths: async () => {
        const { data } = await axios.get(
            `${API_URL}/dashboard/booths/critical-booths`,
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

