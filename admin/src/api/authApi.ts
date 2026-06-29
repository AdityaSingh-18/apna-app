import axios from 'axios';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

import type {
    LoginResponse,
    CheckInvitationResponse,
    RegisterResponse,
} from '@/types/auth';

export const authApi = {
    login: async (
        email: string,
        password: string,
    ): Promise<LoginResponse> => {
        const { data } = await axios.post(
            `${BACKEND_URL}/auth/login`, {
                email,
                password,
            }
        );

        return data;
    },

    checkInvitation: async (
        email: string
    ): Promise<CheckInvitationResponse> => {
        const { data } = await axios.post(
            `${BACKEND_URL}/auth/check-invitation`, {
                email,
            }
        );

        return data;
    },

    register: async (
        formData: FormData
    ): Promise<RegisterResponse> => {
        const { data } = await axios.post(
            `${BACKEND_URL}/auth/register`,
            formData
        );

        return data;
    },
};
