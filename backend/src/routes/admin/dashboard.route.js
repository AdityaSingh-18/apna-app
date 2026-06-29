import {
    dashboardStatsController,
    
    votersCategoryDistributionController,
    turnoutByRegionController,

    topIssuesController,
    topStrategiesController,
    
    boothStatusController,
    boothPerformanceController,
    criticalBoothsController,

    sentimentBreakdownController,
    trendingTopicsController,
} from "../../controllers/admin/dashboard.controller.js";

export const dashboardRoute = async (fastify) => {
    fastify.get("/dashboard/stats", dashboardStatsController);

    fastify.get("/dashboard/voters-category", votersCategoryDistributionController);
    fastify.get("/dashboard/turnout-region", turnoutByRegionController);

    fastify.get("/dashboard/top-issues", topIssuesController);
    fastify.get("/dashboard/top-strategies", topStrategiesController);

    fastify.get("/dashboard/booths/booth-status", boothStatusController);
    fastify.get("/dashboard/booths/booth-performance", boothPerformanceController);
    fastify.get("/dashboard/booths/critical-booths", criticalBoothsController);
    
    fastify.get("/dashboard/sentiments/sentiment-breakdown", sentimentBreakdownController);
    fastify.get("/dashboard/sentiments/trending-topics", trendingTopicsController);
};
