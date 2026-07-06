import {
    userStatsController,

    getUsersController,
    createUserController,
    updateUserController,
    deleteUserController,
} from "../../../controllers/admin/global/manageUsers.controller.js";

export const manageUsersRoute = async (fastify) => {
    fastify.get("/users/stats", userStatsController);

    fastify.get("/users", getUsersController);
    fastify.post("/users", createUserController);
    fastify.put("/users/:id", updateUserController);
    fastify.delete("/users/:id", deleteUserController);
};
