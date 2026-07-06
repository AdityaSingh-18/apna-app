import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import dotenv from "dotenv";
dotenv.config();

import { pool } from "../../db/pool.js";

export const checkInvitation = async (email) => {
    const invitedResult = await pool.query(`
            SELECT *
            FROM pending_admins
            WHERE email = $1
        `,
        [email]
    );

    if (invitedResult.rowCount === 0) {
        return {
            exists: false,
            registered: false,
        };
    }

    const adminResult = await pool.query(`
            SELECT id
            FROM admins
            WHERE email = $1
        `,
        [email]
    );

    return {
        exists: true,
        registered: adminResult.rowCount > 0,
    };
};

export const registerAdmin = async ({
    name,
    email,
    password,
    contact,
    profileImage,
}) => {
    const invitedResult = await pool.query(`
            SELECT *
            FROM pending_admins
            WHERE email = $1
        `,
        [email]
    );

    if (invitedResult.rowCount === 0) {
        throw new Error("This email has not been invited by the super admin");
    }

    const existingAdmin = await pool.query(`
            SELECT id
            FROM admins
            WHERE email = $1
        `,
        [email]
    );

    if (existingAdmin.rowCount > 0) {
        throw new Error("Account already registered");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(`
        INSERT INTO admins
        (
            name,
            email,
            password,
            contact,
            profile_image
        )
        VALUES ($1,$2,$3,$4,$5)
        RETURNING
            id,
            name,
            email,
            contact,
            role,
            status,
            profile_image
        `,
        [
            name,
            email,
            hashedPassword,
            contact,
            profileImage ?? null,
        ]
    );

    await pool.query(`
            DELETE FROM pending_admins
            WHERE email = $1
        `,
        [email]
    );

    return mapAdmin(result.rows[0]);
};

export const loginAdmin = async ({
    email,
    password,
}) => {
    const result = await pool.query(
        `
        SELECT *
        FROM admins
        WHERE email = $1
        `,
        [email]
    );

    const admin = result.rows[0];

    if (!admin) {
        throw new Error("Invalid email or password");
    }

    if (admin.status !== "Active") {
        throw new Error("Your account has been deactivated");
    }

    const validPassword = await bcrypt.compare(password, admin.password);

    if (!validPassword) {
        throw new Error("Invalid email or password");
    }

    const token = jwt.sign(
        {
            id: admin.id,
            email: admin.email,
            role: admin.role,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "3d",
        }
    );

    return {
        token,
        admin: mapAdmin(admin),
    };
};

const mapAdmin = (row) => ({
    id: row.id,
    userName: row.name,
    email: row.email,
    contact: row.contact,
    role: row.role,
    status: row.status,
    profileImage: row.profile_image,
    createdAt: row.created_at,
});