import {
    votersStatsController,

    getVotersController,
    createVoterController,
    updateVoterController,
    deleteVoterController,

    getVotersChartsController,
} from "../controllers/voters.controller.js";

import {
    previewVotersUploadController,
    uploadVotersController,
} from "../controllers/votersUpload.controller.js";

export const votersRoute = async (fastify) => {
    fastify.get("/voters/stats", votersStatsController);

    fastify.get("/voters", getVotersController);
    fastify.post("/voters", createVoterController);
    fastify.put("/voters/:id", updateVoterController);
    fastify.delete("/voters/:id", deleteVoterController);

    fastify.get("/voters/charts", getVotersChartsController);

    fastify.post("/voters/upload-preview", previewVotersUploadController);
    fastify.post("/voters/upload", uploadVotersController);
};
