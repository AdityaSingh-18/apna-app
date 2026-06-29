import {
    warRoomStatsController,

    getIssuesController,
    createIssueController,
    updateIssueController,
    deleteIssueController,

    getStrategiesController,
    createStrategyController,
    updateStrategyController,
    deleteStrategyController,
} from "../../controllers/admin/warRoom.controller.js";

export const adminWarRoomRoute = async (fastify) => {
    fastify.get("/war-room/stats", warRoomStatsController);

    fastify.get("/war-room/issues", getIssuesController);
    fastify.post("/war-room/issues", createIssueController);
    fastify.put("/war-room/issues/:id", updateIssueController);
    fastify.delete("/war-room/issues/:id", deleteIssueController);

    fastify.get("/war-room/strategies", getStrategiesController);
    fastify.post("/war-room/strategies", createStrategyController);
    fastify.put("/war-room/strategies/:id", updateStrategyController);
    fastify.delete("/war-room/strategies/:id", deleteStrategyController);
};
