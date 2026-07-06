import {
    getUserStats,

    getUsers,
    createUser,
    updateUser,
    deleteUser,
} from "../../../services/admin/global/manageUsers.service.js";

export const userStatsController = async (
    req,
    res
) => {
    try {
        const result = await getUserStats();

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

export const getUsersController = async (
    req,
    res
) => {
    try {
        const { search } = req.query;

        const result = await getUsers(search);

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

export const createUserController = async (
    req,
    res
) => {
    try {
        const result = await createUser(req.body);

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

export const updateUserController = async (
    req,
    res
) => {
    try {
        const { id } = req.params;

        const result = await updateUser(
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

export const deleteUserController = async (
    req,
    res
) => {
    try {
        const { id } = req.params;

        await deleteUser(id);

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
