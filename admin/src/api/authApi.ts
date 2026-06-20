import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

export const authApi = {
    login: async (
        email: string,
        password: string
    ) => {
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
    ) => {
        const { data } = await axios.post(
            `${API_URL}/auth/check-invitation`, {
                email,
            }
        );

        return data;
    },

    register: async (
        formData: FormData
    ) => {
        const { data } = await axios.post(
            `${API_URL}/auth/register`,
            formData
        );

        return data;
    },
};
