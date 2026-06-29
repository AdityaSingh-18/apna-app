import {
    getAdminsStats,

    getAdmins,
    updateAdminStatus,
    deleteAdmin,

    addNewAdmin,
    getPendingAdmins,
    updatePendingAdmin,
    deletePendingAdmin,
} from "../../services/admin/admins.service.js";

export const getAdminsStatsController = async (
    req,
    res
) => {
    try {
        const result = await getAdminsStats();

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

export const getAdminsController = async (
    req,
    res
) => {
    try {
        const result = await getAdmins();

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

export const updateAdminStatusController = async (
    req,
    res
) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const result = await updateAdminStatus(
            id,
            status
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

export const deleteAdminController = async (
    req,
    res
) => {
    try {
        const { id } = req.params;

        await deleteAdmin(id);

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

export const addNewAdminController = async (
    req,
    res
) => {
    try {
        console.log("BODY:", req.body);

        const { email } = req.body;

        const result = await addNewAdmin(email);

        return res.code(201).send({
            success: true,
            result,
        });
    }
    catch (err) {
        console.error(err);

        return res.code(400).send({
            success: false,
            message: err.message,
        });
    }
};

export const getPendingAdminsController = async (
    req,
    res
) => {
    try {
        const result = await getPendingAdmins();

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

export const updatePendingAdminController = async (
    req,
    res
) => {
    try {
        const { id } = req.params;
        const { email } = req.body;

        const result = await updatePendingAdmin(
            id,
            email
        );

        return res.send({
            success: true,
            result,
        });
    }
    catch (err) {
        console.error(err);

        return res.code(400).send({
            success: false,
            message: err.message,
        });
    }
};

export const deletePendingAdminController = async (
    req,
    res
) => {
    try {
        const { id } = req.params;

        await deletePendingAdmin(id);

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
