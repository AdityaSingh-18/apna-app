import {
    topIssueController,
    highPriorityIssueController,
    activeStrategyController,
    avgProgressController,

    getIssuesController,
    createIssueController,
    updateIssueController,
    deleteIssueController,

    getStrategiesController,
    createStrategyController,
    updateStrategyController,
    deleteStrategyController,
} from "../controllers/warRoom.controller.js";

export const warRoomRoute = async (fastify) => {
    fastify.get("/war-room/top-issue-percentage", topIssueController);
    fastify.get("/war-room/high-priority-issues-count", highPriorityIssueController);
    fastify.get("/war-room/active-strategies-count", activeStrategyController);
    fastify.get("/war-room/avg-progress-percentage", avgProgressController);

    fastify.get("/war-room/issues", getIssuesController);
    fastify.post("/war-room/issues", createIssueController);
    fastify.put("/war-room/issues/:id", updateIssueController);
    fastify.delete("/war-room/issues/:id", deleteIssueController);

    fastify.get("/war-room/strategies", getStrategiesController);
    fastify.post("/war-room/strategies", createStrategyController);
    fastify.put("/war-room/strategies/:id", updateStrategyController);
    fastify.delete("/war-room/strategies/:id", deleteStrategyController);
};
