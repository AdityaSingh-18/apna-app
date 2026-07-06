import { pool } from "../../../db/pool.js";

export const getUserStats = async () => {
    const [
        total,
        active,
        inactive,
        newThisMonth,
    ] = await Promise.all([
        pool.query(`
            SELECT COUNT(*) AS result
            FROM users
        `),

        pool.query(`
            SELECT COUNT(*) AS result
            FROM users
            WHERE status = 'active'
        `),

        pool.query(`
            SELECT COUNT(*) AS result
            FROM users
            WHERE status = 'inactive'
        `),

        pool.query(`
            SELECT COUNT(*) AS result
            FROM users
            WHERE created_at >= date_trunc('month', NOW())
        `),
    ]);

    return {
        totalUsers: total.rows[0]?.result ?? 0,
        activeUsers: active.rows[0]?.result ?? 0,
        inactiveUsers: inactive.rows[0]?.result ?? 0,
        newThisMonth: newThisMonth.rows[0]?.result ?? 0,
    };
};

export const getUsers = async (search) => {
    if (search) {
        const result = await pool.query(
            `
            SELECT
                id, name, email, title, age, contact,
                experience_years AS "experienceYears",
                party, location,
                profile_image AS "profileImage",
                status, created_at AS "createdAt", updated_at AS "updatedAt"
            FROM users
            WHERE name ILIKE $1
                OR email ILIKE $1
                OR party ILIKE $1
                OR location ILIKE $1
            ORDER BY created_at DESC
            `,
            [`%${search}%`]
        );

        return result.rows;
    }

    const result = await pool.query(`
        SELECT
            id, name, email, title, age, contact,
            experience_years AS "experienceYears",
            party, location,
            profile_image AS "profileImage",
            status, created_at AS "createdAt", updated_at AS "updatedAt"
        FROM users
        ORDER BY created_at DESC
    `);

    return result.rows;
};

export const createUser = async (user) => {
    const result = await pool.query(
        `
        INSERT INTO users
        (name, email, password, title, age, contact, experience_years, party, location, profile_image, status)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
        RETURNING
            id, name, email, title, age, contact,
            experience_years AS "experienceYears",
            party, location,
            profile_image AS "profileImage",
            status, created_at AS "createdAt", updated_at AS "updatedAt"
        `,
        [
            user.name,
            user.email,
            user.password,
            user.title,
            user.age,
            user.contact,
            user.experienceYears,
            user.party,
            user.location,
            user.profileImage,
            user.status ?? 'active',
        ]
    );

    return result.rows[0];
};

export const updateUser = async (id, user) => {
    const result = await pool.query(
        `
        UPDATE users
        SET name = $1,
            email = $2,
            title = $3,
            age = $4,
            contact = $5,
            experience_years = $6,
            party = $7,
            location = $8,
            profile_image = $9,
            status = $10,
            updated_at = NOW()
        WHERE id = $11
        RETURNING
            id, name, email, title, age, contact,
            experience_years AS "experienceYears",
            party, location,
            profile_image AS "profileImage",
            status, created_at AS "createdAt", updated_at AS "updatedAt"
        `,
        [
            user.name,
            user.email,
            user.title,
            user.age,
            user.contact,
            user.experienceYears,
            user.party,
            user.location,
            user.profileImage,
            user.status,
            id,
        ]
    );

    return result.rows[0];
};

export const deleteUser = async (id) => {
    await pool.query(`
        DELETE FROM users
        WHERE id = $1
    `, [id]);

    return true;
};
