import {
    getAdminsStatsController,

    getAdminsController,
    deleteAdminController,
    updateAdminStatusController,
    
    addNewAdminController,
    getPendingAdminsController,
    updatePendingAdminController,
    deletePendingAdminController,
} from "../../controllers/admin/admins.controller.js";

export const adminsRoute = async (fastify) => {
    fastify.get("/admins/stats", getAdminsStatsController);

    fastify.get("/admins", getAdminsController);
    fastify.delete("/admins/:id", deleteAdminController);
    fastify.patch("/admins/:id/status", updateAdminStatusController);

    fastify.post("/admins/new-admin", addNewAdminController);
    fastify.get("/admins/pending-admin", getPendingAdminsController);
    fastify.patch("/admins/pending-admin/:id", updatePendingAdminController);
    fastify.delete("/admins/pending-admin/:id", deletePendingAdminController);
};
