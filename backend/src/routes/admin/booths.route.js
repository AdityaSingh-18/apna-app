import {
    boothsStatsController,

    getBoothsController,
    createBoothController,
    updateBoothController,
    deleteBoothController,

    getBoothsChartsController,
} from "../../controllers/admin/booths.controller.js";

export const boothsRoute = async (fastify) => {
    fastify.get("/booths/stats", boothsStatsController);

    fastify.get("/booths", getBoothsController);
    fastify.post("/booths", createBoothController);
    fastify.put("/booths/:id", updateBoothController);
    fastify.delete("/booths/:id", deleteBoothController);

    fastify.get("/booths/charts", getBoothsChartsController);
};
