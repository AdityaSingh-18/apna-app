import { pool } from "../db/pool.js";

export const getWarRoomStats = async () => {
    const [
        topIssue,
        highPriority,
        activeStrategy,
        avgProgress,
    ] = await Promise.all([
        pool.query(`
            SELECT COALESCE(MAX(percentage), 0) AS result
            FROM major_issues
        `),

        pool.query(`
            SELECT COUNT(*) AS result
            FROM major_issues
            WHERE status = 'High'
        `),

        pool.query(`
            SELECT COUNT(*) AS result
            FROM key_strategies
            WHERE status = 'Active'
        `),

        pool.query(`
           SELECT COALESCE(
                ROUND(AVG(progress)),
                0
            ) AS result
            FROM key_strategies
        `),
    ]);

    return {
        topIssue:
            topIssue.rows[0]?.result ?? 0,

        highPriorityIssues:
            highPriority.rows[0]?.result ?? 0,

        activeStrategies:
            activeStrategy.rows[0]?.result ?? 0,

        avgStrategyProgress:
            avgProgress.rows[0]?.result ?? 0,
    };
};

export const getMajorIssues = async () => {
    const result = await pool.query(`
        SELECT *
        FROM major_issues
        ORDER BY percentage DESC
    `);

    return result.rows;
};

export const createMajorIssue = async (issue) => {
    const result = await pool.query(
        `
        INSERT INTO major_issues
        (title, description, percentage, mentions, status)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *
        `,
        [
            issue.title,
            issue.description,
            issue.percentage,
            issue.mentions,
            issue.status,
        ]
    );

    return result.rows[0];
};

export const updateMajorIssue = async (id, issue) => {
    const result = await pool.query(
        `
        UPDATE major_issues
        SET title = $1,
            description = $2,
            percentage = $3,
            mentions = $4,
            status = $5
        WHERE id = $6
        RETURNING *
        `,
        [
            issue.title,
            issue.description,
            issue.percentage,
            issue.mentions,
            issue.status,
            id,
        ]
    );

    return result.rows[0];
};

export const deleteMajorIssue = async (id) => {
    await pool.query(`
        DELETE FROM major_issues
        WHERE id = $1
    `, [id]);

    return true;
}

export const getKeyStrategies = async () => {
    const result = await pool.query(`
        SELECT *
        FROM key_strategies
        ORDER BY progress DESC
    `);

    return result.rows;
};

export const createKeyStrategy = async (strategy) => {
    const result = await pool.query(
        `
        INSERT INTO key_strategies
        (title, description, progress, priority, status)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING *
        `,
        [
            strategy.title,
            strategy.description,
            strategy.progress,
            strategy.priority,
            strategy.status,
        ]
    );

    return result.rows[0];
};

export const updateKeyStrategy = async (id, strategy) => {
    const result = await pool.query(
        `
        UPDATE key_strategies
        SET title = $1,
            description = $2,
            progress = $3,
            priority = $4,
            status = $5
        WHERE id = $6
        RETURNING *
        `,
        [
            strategy.title,
            strategy.description,
            strategy.progress,
            strategy.priority,
            strategy.status,
            id,
        ]
    );

    return result.rows[0];
};

export const deleteKeyStrategy = async (id) => {
    await pool.query(`
        DELETE FROM key_strategies
        WHERE id = $1
    `, [id]);

    return true;
};
