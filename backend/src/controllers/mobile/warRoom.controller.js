import { 
    getWarRoom 
} from "../../services/mobile/warRoom.service.js";

export const warRoomController = async (
    req,
    res
) => {
    try {
        const result = await getWarRoom();

        return res.send({
            success: true,
            result,
        });
    }
    catch (err) {
        console.error(err);

        return res.code(500).send({
            success: false,
            message: err.message,
        });
    }
};
