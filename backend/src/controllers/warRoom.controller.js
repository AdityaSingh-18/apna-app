import {
    getTopIssue,
    getHighPriority,
    getActiveStrategy,
    getAvgProgress,

    getMajorIssues,
    createMajorIssue,
    updateMajorIssue,
    deleteMajorIssue,

    getKeyStrategies,
    createKeyStrategy,
    updateKeyStrategy,
    deleteKeyStrategy,
} from "../services/warRoom.service.js";

export const topIssueController = async (req, reply) => {
    const result = await getTopIssue();

    return reply.send({
        result,
    });
};

export const highPriorityIssueController = async (req, reply) => {
    const result = await getHighPriority();

    return reply.send({
        result,
    });
};

export const activeStrategyController = async (req, reply) => {
    const result = await getActiveStrategy();

    return reply.send({
        result,
    });
};

export const avgProgressController = async (req, reply) => {
    const result = await getAvgProgress();

    return reply.send({
        result,
    });
};

export const getIssuesController = async (_req, reply) => {
    const result = await getMajorIssues();
    return reply.send({
        result
    });
};

export const createIssueController = async (req, reply) => {
    const result = await createMajorIssue(req.body);
    return reply.send({
        result
    });
};

export const updateIssueController = async (req, reply) => {
    const { id } = req.params;
    const result = await updateMajorIssue(id, req.body);
    return reply.send({
        result
    });
};

export const deleteIssueController = async (req, reply) => {
    const { id } = req.params;
    await deleteMajorIssue(id);
    return reply.send({ 
        success: true 
    });
};

export const getStrategiesController = async (_req, reply) => {
    const result = await getKeyStrategies();
    return reply.send({
        result
    });
};

export const createStrategyController = async (req, reply) => {
    const result = await createKeyStrategy(req.body);
    return reply.send({
        result
    });
};

export const updateStrategyController = async (req, reply) => {
    const { id } = req.params;
    const result = await updateKeyStrategy(id, req.body);
    return reply.send({
        result
    });
};

export const deleteStrategyController = async (req, reply) => {
    const { id } = req.params;
    await deleteKeyStrategy(id);
    return reply.send({ 
        success: true 
    });
};