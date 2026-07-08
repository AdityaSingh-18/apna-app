import { pool } from "../../db/pool.js";

export const getWarRoomStats = async (userId) => {
    const [
        topIssue,
        highPriority,
        activeStrategy,
        avgProgress,
    ] = await Promise.all([
        pool.query(`
            SELECT COALESCE(MAX(percentage), 0) AS result
            FROM major_issues
            WHERE ($1::INT IS NULL OR user_id = $1)
        `,[userId ?? null]),

        pool.query(`
            SELECT COUNT(*) AS result
            FROM major_issues
            WHERE status = 'High'
            AND ($1::INT IS NULL OR user_id = $1)
        `,[userId ?? null]),

        pool.query(`
            SELECT COUNT(*) AS result
            FROM key_strategies
            WHERE status = 'Active'
            AND ($1::INT IS NULL OR user_id = $1)
        `,[userId ?? null]),

        pool.query(`
           SELECT COALESCE(
                ROUND(AVG(progress)),
                0
            ) AS result
            FROM key_strategies
            WHERE ($1::INT IS NULL OR user_id = $1)
        `,[userId ?? null]),
    ]);

    return {
        topIssue: topIssue.rows[0]?.result ?? 0,
        highPriorityIssues: highPriority.rows[0]?.result ?? 0,
        activeStrategies: activeStrategy.rows[0]?.result ?? 0,
        avgStrategyProgress: avgProgress.rows[0]?.result ?? 0,
    };
};

export const getMajorIssues = async (userId) => {
    const result = await pool.query(`
        SELECT *
        FROM major_issues
        WHERE ($1::INT IS NULL OR user_id = $1)
        ORDER BY percentage DESC
    `,[userId ?? null]);

    return result.rows;
};

export const createMajorIssue = async (issue) => {
    const result = await pool.query(`
        INSERT INTO major_issues
        (user_id, title, description, percentage, mentions, status)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
    `,
    [
        issue.userId,
        issue.title,
        issue.description,
        issue.percentage,
        issue.mentions,
        issue.status,
    ]);

    return result.rows[0];
};

export const updateMajorIssue = async (id, issue) => {
    const result = await pool.query(`
        UPDATE major_issues
        SET title = $1,
            description = $2,
            percentage = $3,
            mentions = $4,
            status = $5
        WHERE id = $6
        AND ($7::INT IS NULL OR user_id = $7)
        RETURNING *
    `,
    [
        issue.title,
        issue.description,
        issue.percentage,
        issue.mentions,
        issue.status,
        id,
        issue.userId ?? null,
    ]);

    return result.rows[0];
};

export const deleteMajorIssue = async (id, userId) => {
    await pool.query(`
        DELETE FROM major_issues
        WHERE id = $1
        AND ($2::INT IS NULL OR user_id = $2)
    `, [id, userId ?? null]);

    return true;
}

export const getKeyStrategies = async (userId) => {
    const result = await pool.query(`
        SELECT *
        FROM key_strategies
        WHERE ($1::INT IS NULL OR user_id = $1)
        ORDER BY progress DESC
    `, [userId ?? null]);

    return result.rows;
};

export const createKeyStrategy = async (strategy) => {
    const result = await pool.query(`
        INSERT INTO key_strategies
        (user_id, title, description, progress, priority, status)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
    `,
    [
        strategy.userId,
        strategy.title,
        strategy.description,
        strategy.progress,
        strategy.priority,
        strategy.status,
    ]);

    return result.rows[0];
};

export const updateKeyStrategy = async (id, strategy) => {
    const result = await pool.query(`
        UPDATE key_strategies
        SET title = $1,
            description = $2,
            progress = $3,
            priority = $4,
            status = $5
        WHERE id = $6
        AND ($7::INT IS NULL OR user_id = $7)
        RETURNING *
    `,
    [
        strategy.title,
        strategy.description,
        strategy.progress,
        strategy.priority,
        strategy.status,
        id,
        strategy.userId ?? null,
    ]);

    return result.rows[0];
};

export const deleteKeyStrategy = async (id, userId) => {
    await pool.query(`
        DELETE FROM key_strategies
        WHERE id = $1
        AND ($2::INT IS NULL OR user_id = $2)
    `, [id, userId ?? null]);

    return true;
};
