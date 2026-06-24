import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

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
            `${API_URL}/auth/login`, {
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
            `${API_URL}/auth/check-invitation`, {
                email,
            }
        );

        return data;
    },

    register: async (
        formData: FormData
    ): Promise<RegisterResponse> => {
        const { data } = await axios.post(
            `${API_URL}/auth/register`,
            formData
        );

        return data;
    },
};
