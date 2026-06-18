import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

import type {
    Booth,
    GetBoothsParams,
    BoothFilters,
} from '@/types/booths';

export const boothsApi = {
    getBoothsStats: async (signal?: AbortSignal) => {
        const { data } = await axios.get(
            `${API_URL}/booths/stats`,
            { signal }
        );

        return data;
    },

    getBooths: async (
        params: GetBoothsParams,
        signal?: AbortSignal
    ) => {
        const { data } = await axios.get(
            `${API_URL}/booths`,
            {
                params,
                signal,
            }
        );

        return data;
    },

    getBoothsCharts: async (
        filters: BoothFilters,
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
        };

        const { data } = await axios.get(
            `${API_URL}/booths/charts`,
            { params, signal }
        );

        return data;
    },

    createBooth: async (payload: Booth) => {
        const { data } = await axios.post(
            `${API_URL}/booths`,
            payload
        );

        return data;
    },

    updateBooth: async (id: number, payload: Booth) => {
        const { data } = await axios.put(
            `${API_URL}/booths/${id}`,
            payload
        );

        return data;
    },

    deleteBooth: async (id: number) => {
        const { data } = await axios.delete(
            `${API_URL}/booths/${id}`
        );

        return data;
    },
};
