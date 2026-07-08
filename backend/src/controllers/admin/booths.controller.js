import {
    getBoothsStats,

    getBooths,
    createBooth,
    updateBooth,
    deleteBooth,

    getBoothsCharts,
} from "../../services/admin/booths.service.js";

export const boothsStatsController = async (req,res) => {
    try {
        const { userId } = req.query;
        const result = await getBoothsStats(userId);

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

export const getBoothsController = async (
    req,
    res
) => {
    try {
        const {
            page = 1,
            pageSize = 10,

            search = '',
            status,
            performance,

            minTurnout,
            maxTurnout,

            userId,
        } = req.query;

        const result = await getBooths({
            page: Number(page),
            pageSize: Number(pageSize),

            search,

            status,
            performance,

            minTurnout:
                minTurnout !== undefined
                    ? Number(minTurnout)
                    : undefined,

            maxTurnout:
                maxTurnout !== undefined
                    ? Number(maxTurnout)
                    : undefined,
            userId,
        });

        return res.send({
            success: true,
            result: result.booths,
            pagination: {
                page: Number(page),
                found: result.found,
                total: result.total,
                totalPages: result.totalPages,
            },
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

export const createBoothController = async (
    req,
    res
) => {
    try {
        const { userId } = req.query;
        const booth = await createBooth({...req.body, userId});

        return res.code(201).send({
            success: true,
            result: booth,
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

export const updateBoothController = async (
    req,
    res
) => {
    try {
        const { userId } = req.query;

        const booth = await updateBooth(
            req.params.id,
            {
                ...req.body,
                userId,
            }
        );

        return res.send({
            success: true,
            result: booth,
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

export const deleteBoothController = async (
    req,
    res
) => {
    try {
        const { userId } = req.query;
        await deleteBooth(req.params.id, userId);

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

export const getBoothsChartsController = async (
    req,
    res
) => {
    try {
        const {
            search = '',
            status,
            performance,
            minTurnout,
            maxTurnout,
            userId,
        } = req.query;

        const result = await getBoothsCharts({
            search,

            status,
            performance,

            minTurnout:
                minTurnout !== undefined
                    ? Number(minTurnout)
                    : undefined,

            maxTurnout:
                maxTurnout !== undefined
                    ? Number(maxTurnout)
                    : undefined,
            userId,
        });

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
