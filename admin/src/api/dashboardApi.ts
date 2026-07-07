import axios from 'axios';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export const dashboardApi = {
    getDashboardStats: async (userId?: number) => {
        const { data } = await axios.get(
            `${BACKEND_URL}/dashboard/stats`,
            {
                params: { userId },
            }
        );

        return data;
    },
    
    getVotersCategoryData: async (userId?: number) => {
        const { data } = await axios.get(
            `${BACKEND_URL}/dashboard/voters-category`,
            {
                params: { userId },
            }
        );

        return data;
    },

    getTurnoutByRegionData: async (userId?: number) => {
        const { data } = await axios.get(
            `${BACKEND_URL}/dashboard/turnout-region`,
            {
                params: { userId },
            }
        );

        return data;
    },

    getTopIssues: async (userId?: number) => {
        const { data } = await axios.get(
            `${BACKEND_URL}/dashboard/top-issues`,
            {
                params: { userId },
            }
        );

        return data;
    },

    getTopStrategies: async (userId?: number) => {
        const { data } = await axios.get(
            `${BACKEND_URL}/dashboard/top-strategies`,
            {
                params: { userId },
            }
        );

        return data;
    },
    
    getBoothStatusData: async (userId?: number) => {
        const { data } = await axios.get(
            `${BACKEND_URL}/dashboard/booth-status`,
            {
                params: { userId },
            }
        );

        return data;
    },

    getBoothPerformanceData: async (userId?: number) => {
        const { data } = await axios.get(
            `${BACKEND_URL}/dashboard/booth-performance`,
            {
                params: { userId },
            }
        );

        return data;
    },

    getCriticalBoothsData: async (userId?: number) => {
        const { data } = await axios.get(
            `${BACKEND_URL}/dashboard/critical-booths`,
            {
                params: { userId },
            }
        );

        return data;
    },

    getSentimentBreakdown: async (userId?: number) => {
        const { data } = await axios.get(
            `${BACKEND_URL}/dashboard/sentiment-breakdown`,
            {
                params: { userId },
            }
        );
        return data;
    },

    getTrendingTopics: async (userId?: number) => {
        const { data } = await axios.get(
            `${BACKEND_URL}/dashboard/trending-topics`,
            {
                params: { userId },
            }
        );
        return data;
    },
};
