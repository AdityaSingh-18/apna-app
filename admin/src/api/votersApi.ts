import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

import type {
    Voter,
    GetVotersParams,
    VoterFilters,
} from '@/types/voters';

export const votersApi = {
    getVotersStats: async (signal?: AbortSignal) => {
        const { data } = await axios.get(
            `${API_URL}/voters/stats`,
            { signal }
        );

        return data;
    },

    getVoters: async (
        params: GetVotersParams,
        signal?: AbortSignal
    ) => {
        const { data } = await axios.get(
            `${API_URL}/voters`, {
                params,
                signal,
            }
        );

        return data;
    },

    getVotersCharts: async (
        filters: VoterFilters,
        signal?: AbortSignal
    ) => {
        const params = {
            search: filters.search || undefined,

            gender:
                filters.gender &&
                filters.gender !== 'All'
                    ? filters.gender
                    : undefined,

            category:
                filters.category &&
                filters.category !== 'All'
                    ? filters.category
                    : undefined,

            minAge: filters.minAge,
            maxAge: filters.maxAge,
        };

        const { data } = await axios.get(
            `${API_URL}/voters/charts`, {
                params,
                signal,
            }
        );

        return data;
    },

    createVoter: async (payload: Voter) => {
        const { data } = await axios.post(
            `${API_URL}/voters`,
            payload
        );

        return data;
    },

    updateVoter: async (
        id: number,
        payload: Voter
    ) => {
        const { data } = await axios.put(
            `${API_URL}/voters/${id}`,
            payload
        );

        return data;
    },

    deleteVoter: async (id: number) => {
        const { data } = await axios.delete(
            `${API_URL}/voters/${id}`
        );

        return data;
    },
};
