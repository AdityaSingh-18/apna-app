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
                name,
                email,
                password,
                contact,
                role
            )
            VALUES ($1,$2,$3,$4,$5)
            `,
            [
                "Aditya Singh",
                "aditya12@gmail.com",
                hashedPassword,
                "9876543210",
                "Super Admin",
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

export const dropAllTables = async () => {
    try {
        await pool.query(`DROP TABLE IF EXISTS booth_turnout_history`);
        await pool.query(`DROP TABLE IF EXISTS booths`);

        await pool.query(`DROP TABLE IF EXISTS sentiment_topics`);
        await pool.query(`DROP TABLE IF EXISTS sentiment_overview`);

        await pool.query(`DROP TABLE IF EXISTS key_strategies`);
        await pool.query(`DROP TABLE IF EXISTS major_issues`);

        await pool.query(`DROP TABLE IF EXISTS voters`);
        await pool.query(`DROP TABLE IF EXISTS users`);

        await pool.query(`DROP TABLE IF EXISTS pending_admins`);
        await pool.query(`DROP TABLE IF EXISTS admins`);

        console.log('All tables dropped successfully');
    }
    catch (err) {
        console.log('Failed to drop tables', err);
    }
};
