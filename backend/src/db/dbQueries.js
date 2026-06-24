import { pool } from "./pool.js";
import bcrypt from "bcrypt";

export const addNewAdmin = async () => {
    try {
        await pool.query(`
                INSERT INTO pending_admins (email)
                VALUES ($1)
            `,
            ["admin123@gmail.com",]
        );
        console.log("New Admin added successfully");
    }
    catch(err) {
        console.log("Failed to insert new admin email in database", err);
    }
}

const hashedPassword = await bcrypt.hash("aditya12", 10);

export const addSuperAdmin = async () => {
    try {
        await pool.query(
            `
            INSERT INTO admins(
                user_name,
                email,
                phone_number,
                password,
                role
            )
            VALUES ($1,$2,$3,$4,$5)
            `,
            [
                "Aditya Singh",
                "aditya12@gmail.com",
                "9876543210",
                hashedPassword,
                "super_admin",
            ]
        );
        console.log("Super admin added successfully");
    }
    catch(err) {
        console.log("Failed to insert super admin in database", err);
    }
}

export const dropTable = async () => {
    try {
        await pool.query(`DROP TABLE IF EXISTS admins`);
        await pool.query(`DROP TABLE IF EXISTS pending_admins`);
        console.log('admins and admins_list table dropped');
    }
    catch(err) {
        console.log('Failed to drop tables', err);
    }
}

export const renameTable = async () => {
    try {
        await pool.query(`
            ALTER TABLE admins_list
            RENAME TO pending_admins
        `);

        console.log(
            'admins_list renamed to pending_admins'
        );
    }
    catch (err) {
        console.log(
            'Failed to rename table',
            err
        );
    }
};