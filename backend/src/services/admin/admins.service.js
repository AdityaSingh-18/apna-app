import { pool } from "../../db/pool.js";

export const getAdminsStats = async () => {
    const [
        totalAdmins,
        activeAdmins,
        inactiveAdmins,
        pendingAdmins,
    ] = await Promise.all([
        pool.query(`
            SELECT COUNT(*)::INT AS total
            FROM admins
            WHERE role = 'admin'
        `),

        pool.query(`
            SELECT COUNT(*)::INT AS total
            FROM admins
            WHERE role = 'admin'
            AND status = 'active'
        `),

        pool.query(`
            SELECT COUNT(*)::INT AS total
            FROM admins
            WHERE role = 'admin'
            AND status = 'inactive'
        `),

        pool.query(`
            SELECT COUNT(*)::INT AS total
            FROM pending_admins
        `),
    ]);

    return {
        totalAdmins: totalAdmins.rows[0]?.total ?? 0,
        activeAdmins: activeAdmins.rows[0]?.total ?? 0,
        inactiveAdmins: inactiveAdmins.rows[0]?.total ?? 0,
        pendingAdmins: pendingAdmins.rows[0]?.total ?? 0,
    };
};

export const getAdmins = async () => {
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
        WHERE role = 'admin'
        ORDER BY id DESC
    `);

    return result.rows;
};

export const updateAdminStatus = async (
    id,
    status
) => {
    const result = await pool.query(`
            UPDATE admins
            SET
                status = $1,
                updated_at = NOW()
            WHERE id = $2
            AND role = 'admin'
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
        [status, id,]
    );

    if (result.rowCount === 0) {
        throw new Error("Admin not found");
    }

    return result.rows[0];
};

export const deleteAdmin = async (id) => {
    const result = await pool.query(`
            DELETE FROM admins
            WHERE id = $1
            AND role = 'admin'
            RETURNING *
        `,
        [id]
    );

    if (result.rowCount === 0) {
        throw new Error("Admin not found");
    }

    return true;
};

export const addNewAdmin = async (email) => {
    const pendingCheck = await pool.query(`
            SELECT id
            FROM pending_admins
            WHERE LOWER(email) = LOWER($1)
        `,
        [email]
    );

    if (pendingCheck.rowCount > 0) {
        throw new Error("Email already exists in pending admins");
    }

    const adminCheck = await pool.query(`
            SELECT id
            FROM admins
            WHERE LOWER(email) = LOWER($1)
        `,
        [email]
    );

    if (adminCheck.rowCount > 0) {
        throw new Error("Admin already registered");
    }

    const result = await pool.query(`
            INSERT INTO pending_admins
            (email)
            VALUES ($1)
            RETURNING
                id,
                email,
                created_at AS "createdAt"
        `,
        [email]
    );

    return result.rows[0];
};

export const getPendingAdmins = async () => {
    const result = await pool.query(`
        SELECT
            id,
            email,
            created_at AS "createdAt"
        FROM pending_admins
        ORDER BY id DESC
    `);

    return result.rows;
};

export const updatePendingAdmin = async (
    id,
    email
) => {
    const result = await pool.query(`
            UPDATE pending_admins
            SET email = $1
            WHERE id = $2
            RETURNING
                id,
                email,
                created_at AS "createdAt"
        `,
        [email, id,]
    );

    if (result.rowCount === 0) {
        throw new Error("Pending admin not found");
    }

    return result.rows[0];
};

export const deletePendingAdmin = async (id) => {
    const result = await pool.query(`
            DELETE FROM pending_admins
            WHERE id = $1
            RETURNING *
        `,
        [id]
    );

    if (result.rowCount === 0) {
        throw new Error("Pending admin not found");
    }

    return true;
};
