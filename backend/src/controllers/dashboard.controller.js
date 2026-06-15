import {
    getTotalVoters,
    getTotalBooths,
    getCriticalBooths,
    getPublicMood,
    getTopIssues,
    getTopStrategies,
    getCriticalBoothList,
    getBoothStatusData,
    getBoothPerformanceData,
} from "../services/dashboard.service.js";

export const totalVotersController = async (req, reply) => {
    const result = await getTotalVoters();

    return reply.send({
        result,
    });
};

export const totalBoothsController = async (req, reply) => {
    const result = await getTotalBooths();

    return reply.send({
        result,
    });
};

export const criticalBoothsController = async (req, reply) => {
    const result = await getCriticalBooths();

    return reply.send({
        result,
    });
};

export const publicMoodController = async (req, reply) => {
    const result = await getPublicMood();

    return reply.send({
        result,
    });
};

export const topIssuesController = async (req, reply) => {
    const result = await getTopIssues();

    return reply.send(result);
};

export const topStrategiesController = async (req, reply) => {
    const result = await getTopStrategies();

    return reply.send(result);
};

export const criticalBoothListController = async (_req, reply) => {
    const result = await getCriticalBoothList();

    return reply.send({
        result,
    });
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

export const sentimentBreakdownController = async (req, reply) => {
    const result = await getSentimentBreakdown();
    return reply.send(result);
};

export const trendingTopicsController = async (req, reply) => {
    const result = await getTrendingTopics();
    return reply.send(result);
};