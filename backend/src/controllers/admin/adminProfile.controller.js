import {
    getProfile,
    removeProfileImage,
    updateProfile,
    updateProfileImage,
} from "../../services/admin/adminProfile.service.js";

import jwt from "jsonwebtoken";

export const getProfileController = async (
    req,
    res
) => {
    try {
        const authHeader = req.headers.authorization;
        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const adminId = decoded.id;
        const result = await getProfile(adminId);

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

export const updateProfileController = async (
    req,
    res
) => {
    try {
        const authHeader = req.headers.authorization;
        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const adminId = decoded.id;

        const {
            name,
            phoneNumber,
        } = req.body;

        const result = await updateProfile(
            adminId,
            {
                name,
                phoneNumber,
            }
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

export const updateProfileImageController = async (
    req,
    res
) => {
    try {
        const authHeader = req.headers.authorization;
        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const adminId = decoded.id;

        const image = await req.file();

        if (!image) {
            throw new Error("Profile image is required");
        }

        if (!image.mimetype.startsWith("image/")) {
            throw new Error("Only image files are allowed");
        }

        const buffer = await image.toBuffer();
        const profileImage = `data:${image.mimetype};base64,${buffer.toString("base64")}`;

        const result = await updateProfileImage(
            adminId,
            profileImage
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

export const removeProfileImageController = async (
    req,
    res
) => {
    try {
        const authHeader = req.headers.authorization;
        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const result = await removeProfileImage(
            decoded.id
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
