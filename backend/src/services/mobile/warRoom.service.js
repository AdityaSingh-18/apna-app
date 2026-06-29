import { pool } from "../../db/pool.js";

export const getWarRoom = async () => {
    const [
        majorIssues,
        keyStrategies,
        recentVoters,
    ] = await Promise.all([
        pool.query(`
            SELECT *
            FROM major_issues
            ORDER BY percentage DESC
        `),

        pool.query(`
            SELECT *
            FROM key_strategies
            ORDER BY progress DESC
        `),

        pool.query(`
            SELECT *
            FROM voters
            ORDER BY created_at DESC
            LIMIT 10
        `),
    ]);

    return {
        majorIssues: majorIssues.rows,
        keyStrategies: keyStrategies.rows,
        recentVoters: recentVoters.rows,
    };
};
