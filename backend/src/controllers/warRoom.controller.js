import {
    getWarRoomStats,

    getMajorIssues,
    createMajorIssue,
    updateMajorIssue,
    deleteMajorIssue,

    getKeyStrategies,
    createKeyStrategy,
    updateKeyStrategy,
    deleteKeyStrategy,
} from "../services/warRoom.service.js";

export const warRoomStatsController = async (req, res) => {
    const result = await getWarRoomStats();

    return res.send({
        success: true,
        result,
    });
};

export const getIssuesController = async (req, res) => {
    const result = await getMajorIssues();
    
    return res.send({
        result
    });
};

export const createIssueController = async (req, res) => {
    const result = await createMajorIssue(req.body);
    
    return res.send({
        result
    });
};

export const updateIssueController = async (req, res) => {
    const { id } = req.params;
    const result = await updateMajorIssue(id, req.body);
    
    return res.send({
        result
    });
};

export const deleteIssueController = async (req, res) => {
    const { id } = req.params;
    await deleteMajorIssue(id);
    
    return res.send({ 
        success: true 
    });
};

export const getStrategiesController = async (req, res) => {
    const result = await getKeyStrategies();
    
    return res.send({
        result
    });
};

export const createStrategyController = async (req, res) => {
    const result = await createKeyStrategy(req.body);
    
    return res.send({
        result
    });
};

export const updateStrategyController = async (req, res) => {
    const { id } = req.params;
    const result = await updateKeyStrategy(id, req.body);
    
    return res.send({
        result
    });
};

export const deleteStrategyController = async (req, res) => {
    const { id } = req.params;
    await deleteKeyStrategy(id);
    
    return res.send({ 
        success: true 
    });
};
