import {
    getVotersStats,

    getVoters,
    createVoter,
    updateVoter,
    deleteVoter,

    getVotersCharts,
} from "../services/voters.service.js";

export const votersStatsController = async (req, res) => {
    const result = await getVotersStats();

    return res.send({
        success: true,
        result,
    });
};

export const getVotersController = async (
    req,
    res
) => {
    const {
        page = 1,
        pageSize = 10,
        
        search = '',
        gender,
        category,

        minAge,
        maxAge,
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
    });

    return res.send({
        success: true,
        result: result.voters,
        pagination: {
            page: Number(page),
            pageSize: Number(pageSize),
            total: result.total,
            totalPages: result.totalPages,
        },
    });
};

export const createVoterController = async (req, res) => {
    try {
        const voter = await createVoter(req.body);

        return res.code(201).send({
            success: true,
            result: voter,
        });
    } catch (err) {
        console.error(err);

        return res.code(500).send({
            success: false,
            message: err.message,
        });
    }
};

export const updateVoterController = async (req, res) => {
    try {
        const voter = await updateVoter(req.params.id, req.body);

        return res.send({
            success: true,
            result: voter,
        });
    } 
    catch (err) {
        return res.code(404).send({
            success: false,
            message: err.message,
        });
    }
};

export const deleteVoterController = async (req, res) => {
    try{ 
        const { id } = req.params;
        await deleteVoter(id);

        return res.send({
            success: true,
        });
    }
    catch (err) {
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
    const {
        search = '',
        gender,
        category,
        minAge,
        maxAge,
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
    });

    return res.send({
        success: true,
        result,
    });
};