import axios from 'axios';

const API_URL = 'http://192.168.1.9:3000/api';

export const warRoomApi = {
    getWarRoom: async () => {
        const { data } = await axios.get(
            `${API_URL}/mobile/war-room`
        );

        return data;
    },
};
