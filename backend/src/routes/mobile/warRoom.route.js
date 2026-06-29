import { 
    warRoomController 
} from "../../controllers/mobile/warRoom.controller.js";

export const mobileWarRoomRoute = async (fastify) => {
    fastify.get("/war-room", warRoomController);
};