import {
    totalVotersController,
    totalBoothsController,
    criticalBoothsController,
    publicMoodController,
    topIssuesController,
    topStrategiesController,
} from "../controllers/dashboard.controller.js";

export const dashboardRoute = async (fastify) => {
    fastify.get(
        "/dashboard/kpi/total-voters",
        totalVotersController,
    );

    fastify.get(
        "/dashboard/kpi/total-booths",
        totalBoothsController,
    );

    fastify.get(
        "/dashboard/kpi/critical-booths",
        criticalBoothsController,
    );

    fastify.get(
        "/dashboard/kpi/public-mood",
        publicMoodController,
    );

    fastify.get(
        "/dashboard/issues",
        topIssuesController,
    );

    fastify.get(
        "/dashboard/strategies",
        topStrategiesController,
    );

    fastify.get(
        "/dashboard/booths/critical-list",
        criticalBoothListController,
    );

    fastify.get(
        "/dashboard/booths/status",
        boothStatusController,
    );

    fastify.get(
        "/dashboard/booths/performance",
        boothPerformanceController,
    );

    fastify.get(
        "/dashboard/sentiment/breakdown", 
        sentimentBreakdownController
    );

    fastify.get(
        "/dashboard/sentiment/trending", 
        trendingTopicsController
    );
};
