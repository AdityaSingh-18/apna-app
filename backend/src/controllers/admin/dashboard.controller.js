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
    const result = await getDashboardStats();

    return res.send({
        success: true,
        result,
    });
};

export const votersCategoryDistributionController = async (req, res) => {
    const result = await getVotersCategoryDistribution();
    return res.send(result);
};

export const turnoutByRegionController = async (req, res) => {
    const result = await getTurnoutByRegion();
    return res.send(result);
};

export const topIssuesController = async (req, res) => {
    const result = await getTopIssues();
    return res.send(result);
};

export const topStrategiesController = async (req, res) => {
    const result = await getTopStrategies();
    return res.send(result);
};

export const boothStatusController = async (req, res) => {
    const result = await getBoothStatusData();

    return res.send({
        result,
    });
};

export const boothPerformanceController = async (req, res) => {
    const result = await getBoothPerformanceData();
    
    return res.send({
        result,
    });
};

export const criticalBoothsController = async (req, res) => {
    const result = await getCriticalBoothsData();

    return res.send({
        result,
    });
};

export const sentimentBreakdownController = async (req, res) => {
    const result = await getSentimentBreakdown();
    return res.send(result);
};

export const trendingTopicsController = async (req, res) => {
    const result = await getTrendingTopics();
    return res.send(result);
};
