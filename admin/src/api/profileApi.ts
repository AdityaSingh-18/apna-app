import axios from 'axios';

const API_URL = 'http://localhost:3000/api';


export const getProfile = async () => {
    const token = JSON.parse(localStorage.getItem("admin_token"));
    
    const {data} = await axios.get(
        `${API_URL}/admins/profile`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return data;
};

export const updateProfile = async (
    payload: {
        name: string;
        phoneNumber: string;
    }
) => {
    const token = JSON.parse(localStorage.getItem("admin_token"));
    
    const {data} = await axios.put(
        `${API_URL}/admins/profile`,
        payload,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return data;
};

export const updateProfileImage = async (
    image: File
) => {
    if (!image.type.startsWith('image/')) {
        throw new Error('Please select a valid image');
    }

    const token = JSON.parse(localStorage.getItem("admin_token"));

    const formData = new FormData();

    formData.append('profileImage', image);

    const { data } = await axios.patch(
        `${API_URL}/admins/profile/image`,
        formData,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return data;
};

export const removeProfileImage = async () => {
    const token = JSON.parse(localStorage.getItem("admin_token"));

    const { data } = await axios.delete(
        `${API_URL}/admins/profile/image`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return data;
};
