import axios from 'axios';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

import type {
    Booth,
    GetBoothsParams,
    BoothFilters,
} from '@/types/booths';

export const boothsApi = {
    getBoothsStats: async (
        userId?: number,
        signal?: AbortSignal
    ) => {
        const { data } = await axios.get(
            `${BACKEND_URL}/booths/stats`,
            { 
                params: { userId },
                signal 
            }
        );

        return data;
    },

    getBooths: async (
        params: GetBoothsParams,
        userId?: number,
        signal?: AbortSignal
    ) => {
        const { data } = await axios.get(
            `${BACKEND_URL}/booths`,
            {
                params: {
                    ...params,
                    userId,
                },
                signal,
            }
        );

        return data;
    },

    getBoothsCharts: async (
        filters: BoothFilters,
        userId?: number,
        signal?: AbortSignal
    ) => {
        const params = {
            search: filters.search || undefined,

            status:
                filters.status && filters.status !== 'All'
                    ? filters.status
                    : undefined,

            performance:
                filters.performance && filters.performance !== 'All'
                    ? filters.performance
                    : undefined,

            minTurnout: filters.minTurnout ? Number(filters.minTurnout) : undefined,
            maxTurnout: filters.maxTurnout ? Number(filters.maxTurnout) : undefined,

            userId,
        };

        const { data } = await axios.get(
            `${BACKEND_URL}/booths/charts`,
            { 
                params, 
                signal 
            }
        );

        return data;
    },

    createBooth: async (
        payload: Booth, 
        userId?: number
    ) => {
        const { data } = await axios.post(
            `${BACKEND_URL}/booths`,
            payload,
            {
                params: { userId },
            }
        );

        return data;
    },

    updateBooth: async (
        id: number, 
        payload: Booth, 
        userId?: number
    ) => {
        const { data } = await axios.put(
            `${BACKEND_URL}/booths/${id}`,
            payload,
            {
                params: { userId },
            }
        );

        return data;
    },

    deleteBooth: async (
        id: number,
        userId?: number
    ) => {
        const { data } = await axios.delete(
            `${BACKEND_URL}/booths/${id}`,
            {
                params: { userId },
            }
        );

        return data;
    },
};
