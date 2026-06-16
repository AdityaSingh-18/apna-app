import {
    getTotalVoters,
    getTotalBooths,
    getCriticalBoothsCount,
    getPublicMood,
    
    getVotersCategoryDistribution,
    getTurnoutByRegion,

    getTopIssues,
    getTopStrategies,
    
    getBoothStatusData,
    getBoothPerformanceData,
    getCriticalBoothsData,

    getSentimentBreakdown,
    getTrendingTopics,
} from "../services/dashboard.service.js";

export const totalVotersController = async (_req, reply) => {
    const result = await getTotalVoters();

    return reply.send({
        result,
    });
};

export const totalBoothsController = async (_req, reply) => {
    const result = await getTotalBooths();

    return reply.send({
        result,
    });
};

export const criticalBoothsCountController = async (_req, reply) => {
    const result = await getCriticalBoothsCount();

    return reply.send({
        result,
    });
};

export const publicMoodController = async (_req, reply) => {
    const result = await getPublicMood();

    return reply.send({
        result,
    });
};

export const votersCategoryDistributionController = async (_req, reply) => {
    const result = await getVotersCategoryDistribution();

    return reply.send(result);
};

export const turnoutByRegionController = async (_req, reply) => {
    const result = await getTurnoutByRegion();

    return reply.send(result);
};

export const topIssuesController = async (_req, reply) => {
    const result = await getTopIssues();

    return reply.send(result);
};

export const topStrategiesController = async (_req, reply) => {
    const result = await getTopStrategies();

    return reply.send(result);
};

export const boothStatusController = async (_req, reply) => {
    const result = await getBoothStatusData();

    return reply.send({
        result,
    });
};

export const boothPerformanceController = async (_req, reply) => {
    const result = await getBoothPerformanceData();
    
    return reply.send({
        result,
    });
};

export const criticalBoothsController = async (_req, reply) => {
    const result = await getCriticalBoothsData();

    return reply.send({
        result,
    });
};

export const sentimentBreakdownController = async (_req, reply) => {
    const result = await getSentimentBreakdown();
    return reply.send(result);
};

export const trendingTopicsController = async (_req, reply) => {
    const result = await getTrendingTopics();
    return reply.send(result);
};