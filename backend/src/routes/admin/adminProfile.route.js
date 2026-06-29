import {
    getProfileController,
    removeProfileImageController,
    updateProfileController,
    updateProfileImageController,
} from "../../controllers/admin/adminProfile.controller.js";

export const adminProfileRoute = async (fastify) => {
    fastify.get("/admins/profile", getProfileController);
    fastify.put("/admins/profile", updateProfileController);

    fastify.patch("/admins/profile/image", updateProfileImageController);
    fastify.delete("/admins/profile/image", removeProfileImageController);
};