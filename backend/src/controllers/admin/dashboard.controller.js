import {
    getDashboardStats,

    getVotersCategoryDistribution,
    getTurnoutByRegion,

    getTopIssues,
    getTopStrategies,

    getBoothStatusData,
    getBoothPerformanceData,
    getCriticalBoothsData,

    getSentimentBreakdown,
    getTrendingTopics,
} from "../../services/admin/dashboard.service.js";

export const dashboardStatsController = async (req, res) => {
    try {
        const { userId } = req.query;
        const result = await getDashboardStats(userId);

        return res.send({
            success: true,
            result,
        });
    }
    catch (err) {
        console.error(err);

        return res.code(500).send({
            success: false,
            message: err.message,
        });
    }
};

export const votersCategoryDistributionController = async (req, res) => {
    try {
        const { userId } = req.query;
        const result = await getVotersCategoryDistribution(userId);

        return res.send(result);
    }
    catch (err) {
        console.error(err);

        return res.code(500).send({
            success: false,
            message: err.message,
        });
    }
};

export const turnoutByRegionController = async (req, res) => {
    try {
        const { userId } = req.query;
        const result = await getTurnoutByRegion(userId);

        return res.send(result);
    }
    catch (err) {
        console.error(err);

        return res.code(500).send({
            success: false,
            message: err.message,
        });
    }
};

export const topIssuesController = async (req, res) => {
    try {
        const { userId } = req.query;
        const result = await getTopIssues(userId);

        return res.send(result);
    }
    catch (err) {
        console.error(err);

        return res.code(500).send({
            success: false,
            message: err.message,
        });
    }
};

export const topStrategiesController = async (req, res) => {
    try {
        const { userId } = req.query;
        const result = await getTopStrategies(userId);

        return res.send(result);
    }
    catch (err) {
        console.error(err);

        return res.code(500).send({
            success: false,
            message: err.message,
        });
    }
};

export const boothStatusController = async (req, res) => {
    try {
        const { userId } = req.query;
        const result = await getBoothStatusData(userId);

        return res.send({
            result,
        });
    }
    catch (err) {
        console.error(err);

        return res.code(500).send({
            success: false,
            message: err.message,
        });
    }
};

export const boothPerformanceController = async (req, res) => {
    try {
        const { userId } = req.query;
        const result = await getBoothPerformanceData(userId);

        return res.send({
            result,
        });
    }
    catch (err) {
        console.error(err);

        return res.code(500).send({
            success: false,
            message: err.message,
        });
    }
};

export const criticalBoothsController = async (req, res) => {
    try {
        const { userId } = req.query;
        const result = await getCriticalBoothsData(userId);

        return res.send({
            result,
        });
    }
    catch (err) {
        console.error(err);

        return res.code(500).send({
            success: false,
            message: err.message,
        });
    }
};

export const sentimentBreakdownController = async (req, res) => {
    try {
        const { userId } = req.query;
        const result = await getSentimentBreakdown(userId);

        return res.send(result);
    }
    catch (err) {
        console.error(err);

        return res.code(500).send({
            success: false,
            message: err.message,
        });
    }
};

export const trendingTopicsController = async (req, res) => {
    try {
        const { userId } = req.query;
        const result = await getTrendingTopics(userId);

        return res.send(result);
    }
    catch (err) {
        console.error(err);

        return res.code(500).send({
            success: false,
            message: err.message,
        });
    }
};