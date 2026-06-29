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
} from "../../services/admin/warRoom.service.js";

export const warRoomStatsController = async (
    req,
    res
) => {
    try {
        const result = await getWarRoomStats();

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

export const getIssuesController = async (
    req,
    res
) => {
    try {
        const result = await getMajorIssues();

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

export const createIssueController = async (
    req,
    res
) => {
    try {
        const result = await createMajorIssue(req.body);

        return res.code(201).send({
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

export const updateIssueController = async (
    req,
    res
) => {
    try {
        const { id } = req.params;

        const result = await updateMajorIssue(
            id,
            req.body
        );

        return res.send({
            success: true,
            result,
        });
    }
    catch (err) {
        console.error(err);

        return res.code(404).send({
            success: false,
            message: err.message,
        });
    }
};

export const deleteIssueController = async (
    req,
    res
) => {
    try {
        const { id } = req.params;

        await deleteMajorIssue(id);

        return res.send({
            success: true,
        });
    }
    catch (err) {
        console.error(err);

        return res.code(404).send({
            success: false,
            message: err.message,
        });
    }
};

export const getStrategiesController = async (
    req,
    res
) => {
    try {
        const result = await getKeyStrategies();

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

export const createStrategyController = async (
    req,
    res
) => {
    try {
        const result = await createKeyStrategy(req.body);

        return res.code(201).send({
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

export const updateStrategyController = async (
    req,
    res
) => {
    try {
        const { id } = req.params;

        const result = await updateKeyStrategy(
            id,
            req.body
        );

        return res.send({
            success: true,
            result,
        });
    }
    catch (err) {
        console.error(err);

        return res.code(404).send({
            success: false,
            message: err.message,
        });
    }
};

export const deleteStrategyController = async (
    req,
    res
) => {
    try {
        const { id } = req.params;

        await deleteKeyStrategy(id);

        return res.send({
            success: true,
        });
    }
    catch (err) {
        console.error(err);

        return res.code(404).send({
            success: false,
            message: err.message,
        });
    }
};
