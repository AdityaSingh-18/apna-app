import axios from 'axios';

import type {
    Voter,
    GetVotersParams,
    VoterFilters,
    VoterUploadPreviewResponse,
    UploadVoterPreview,
} from '@/types/voters';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

export const votersApi = {
    getVotersStats: async (
        userId?: number,
        signal?: AbortSignal
    ) => {
        const { data } = await axios.get(
            `${BACKEND_URL}/voters/stats`,
            {
                params: { userId },
                signal,
            }
        );

        return data;
    },

    getVoters: async (
        params: GetVotersParams,
        signal?: AbortSignal
    ) => {
        const { data } = await axios.get(
            `${BACKEND_URL}/voters`,
            {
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
            userId: filters.userId,
        };

        const { data } = await axios.get(
            `${BACKEND_URL}/voters/charts`,
            {
                params,
                signal,
            }
        );

        return data;
    },

    createVoter: async (
        payload: Voter,
        userId?: number
    ) => {
        const { data } = await axios.post(
            `${BACKEND_URL}/voters`,
            payload,
            {
                params: { userId },
            }
        );

        return data;
    },

    updateVoter: async (
        id: number,
        payload: Voter,
        userId?: number
    ) => {
        const { data } = await axios.put(
            `${BACKEND_URL}/voters/${id}`,
            payload,
            {
                params: { userId },
            }
        );

        return data;
    },

    deleteVoter: async (
        id: number,
        userId?: number
    ) => {
        const { data } = await axios.delete(
            `${BACKEND_URL}/voters/${id}`,
            {
                params: { userId },
            }
        );

        return data;
    },

    previewUpload: async (
        file: File,
        userId?: number,
        onUploadProgress?: (progress: number) => void,
    ) => {
        const formData = new FormData();

        formData.append('file', file);

        const { data } = await axios.post<
            VoterUploadPreviewResponse
        >(
            `${BACKEND_URL}/voters/upload-preview`,
            formData,
            {
                params: { userId },

                headers: {
                    'Content-Type':
                        'multipart/form-data',
                },

                onUploadProgress: event => {
                    if (
                        !event.total ||
                        !onUploadProgress
                    ) {
                        return;
                    }

                    onUploadProgress(
                        Math.round(
                            (event.loaded * 100) /
                                event.total
                        )
                    );
                },
            }
        );

        return data;
    },

    uploadVoters: async (
        voters: UploadVoterPreview[],
        userId?: number
    ) => {
        const { data } = await axios.post(
            `${BACKEND_URL}/voters/upload`,
            voters,
            {
                params: { userId },

                headers: {
                    'Content-Type':
                        'application/json',
                },
            }
        );

        return data;
    },
};
