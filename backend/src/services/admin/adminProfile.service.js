import { pool } from "../../db/pool.js";

export const getProfile = async (adminId) => {
    const result = await pool.query(`
            SELECT
                id,
                user_name AS "name",
                email,
                phone_number AS "phoneNumber",
                role,
                status,
                profile_image AS "profileImage",
                created_at AS "createdAt"
            FROM admins
            WHERE id = $1
        `,
        [adminId]
    );

    if (result.rowCount === 0) {
        throw new Error("Profile not found");
    }

    return result.rows[0];
};

export const updateProfile = async (
    adminId,
    {
        name,
        phoneNumber,
    }
) => {
    const result = await pool.query(`
            UPDATE admins
            SET
                user_name = $1,
                phone_number = $2,
                updated_at = NOW()
            WHERE id = $3
            RETURNING
                id,
                user_name AS "name",
                email,
                phone_number AS "phoneNumber",
                role,
                status,
                profile_image AS "profileImage",
                created_at AS "createdAt"
        `,
        [name, phoneNumber, adminId,]
    );

    if (result.rowCount === 0) {
        throw new Error("Profile not found");
    }

    return result.rows[0];
};

export const updateProfileImage = async (
    adminId,
    profileImage
) => {
    const result = await pool.query(
        `
        UPDATE admins
        SET
            profile_image = $1,
            updated_at = NOW()
        WHERE id = $2
        RETURNING
            profile_image AS "profileImage"
        `,
        [
            profileImage,
            adminId,
        ]
    );

    return result.rows[0];
};

export const removeProfileImage = async (
    adminId
) => {
    const result = await pool.query(
        `
        UPDATE admins
        SET
            profile_image = NULL,
            updated_at = NOW()
        WHERE id = $1
        RETURNING
            profile_image AS "profileImage"
        `,
        [adminId]
    );

    return result.rows[0];
};
