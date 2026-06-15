import bcrypt from "bcrypt";
import { pool } from "../config/pool.js";

export const adminSignup = async (
    request,
    reply,
) => {
    const {
        fullName,
        email,
        password,
    } = request.body;

    const existingAdmin =
        await pool.query(
            `
            SELECT id
            FROM admins
            WHERE email = $1
            `,
            [email],
        );

    if (existingAdmin.rows.length) {
        return reply.status(400).send({
            message: "Admin already exists",
        });
    }

    const hashedPassword =
        await bcrypt.hash(password, 10);

    const result =
        await pool.query(
            `
            INSERT INTO admins (
                full_name,
                email,
                password
            )
            VALUES ($1, $2, $3)
            RETURNING *
            `,
            [
                fullName,
                email,
                hashedPassword,
            ],
        );

    const admin = result.rows[0];

    const token =
        await reply.jwtSign({
            adminId: admin.id,
            email: admin.email,
        });

    return reply.send({
        token,
        admin,
    });
};

export const adminSignin = async (
    request,
    reply,
) => {
    const {
        email,
        password,
    } = request.body;

    const result =
        await pool.query(
            `
            SELECT *
            FROM admins
            WHERE email = $1
            `,
            [email],
        );

    const admin = result.rows[0];

    if (!admin) {
        return reply.status(401).send({
            message: "Invalid credentials",
        });
    }

    const validPassword =
        await bcrypt.compare(
            password,
            admin.password,
        );

    if (!validPassword) {
        return reply.status(401).send({
            message: "Invalid credentials",
        });
    }

    const token =
        await reply.jwtSign({
            adminId: admin.id,
            email: admin.email,
        });

    return reply.send({
        token,
        admin,
    });
};

export const getCurrentAdmin = async (
    request,
    reply,
) => {
    const result =
        await pool.query(
            `
            SELECT
                id,
                full_name,
                email,
                profile_image
            FROM admins
            WHERE id = $1
            `,
            [request.user.adminId],
        );

    return reply.send(
        result.rows[0],
    );
};