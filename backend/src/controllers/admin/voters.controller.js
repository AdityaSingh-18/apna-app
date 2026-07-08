import {
    getVotersStats,

    getVoters,
    createVoter,
    updateVoter,
    deleteVoter,

    getVotersCharts,
} from "../../services/admin/voters.service.js";

export const votersStatsController = async (req, res) => {
    try {
        const { userId } = req.query;
        const result = await getVotersStats(userId);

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

export const getVotersController = async (
    req,
    res
) => {
    try {
        const {
            page = 1,
            pageSize = 10,

            search = '',
            gender,
            category,

            minAge,
            maxAge,

            userId,
        } = req.query;

        const result = await getVoters({
            page: Number(page),
            pageSize: Number(pageSize),

            search,
            gender,
            category,

            minAge:
                minAge !== undefined
                    ? Number(minAge)
                    : undefined,

            maxAge:
                maxAge !== undefined
                    ? Number(maxAge)
                    : undefined,
            userId,
        });

        return res.send({
            success: true,
            result: result.voters,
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

export const createVoterController = async (
    req,
    res
) => {
    try {
        const { userId } = req.query;

        const voter = await createVoter({
            ...req.body,
            userId,
        });

        return res.code(201).send({
            success: true,
            result: voter,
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

export const updateVoterController = async (
    req,
    res
) => {
    try {
        const { userId } = req.query;
        const voter = await updateVoter(
            req.params.id,
            {
                ...req.body,
                userId,
            }
        );

        return res.send({
            success: true,
            result: voter,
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

export const deleteVoterController = async (
    req,
    res
) => {
    try {
        const { id } = req.params;
        const { userId } = req.query;

        await deleteVoter(id, userId);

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

export const getVotersChartsController = async (
    req,
    res
) => {
    try {
        const {
            search = '',
            gender,
            category,
            minAge,
            maxAge,
            userId,
        } = req.query;

        const result = await getVotersCharts({
            search,
            gender,
            category,

            minAge:
                minAge !== undefined
                    ? Number(minAge)
                    : undefined,

            maxAge:
                maxAge !== undefined
                    ? Number(maxAge)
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
