import { pool } from "../db/pool.js";

export const getTotalVoters = async () => {
    const result = await pool.query(`
        SELECT COUNT(*) AS result
        FROM voters
    `);

    return Number(result.rows[0]?.result ?? 0);
};

export const getTotalBooths = async () => {
    const result = await pool.query(`
        SELECT COUNT(*) AS result
        FROM booths
    `);

    return Number(result.rows[0]?.result ?? 0);
};

export const getCriticalBooths = async () => {
    const result = await pool.query(`
        SELECT COUNT(*) AS result
        FROM booths
        WHERE status = 'Critical'
    `);

    return Number(result.rows[0]?.result ?? 0);
};

export const getPublicMood = async () => {
    const result = await pool.query(`
        SELECT COALESCE(
            ROUND(
                AVG(
                    (
                        positive_percentage +
                        neutral_percentage +
                        negative_percentage
                    ) / 3.0
                )
            ),
            0
        ) AS result
        FROM sentiment_overview
    `);

    return Number(result.rows[0]?.result ?? 0);
};

export const getVoterCategoryDistribution = async () => {
    const result = await pool.query(`
        SELECT
            category AS label,
            COUNT(*)::INTEGER AS value
        FROM voters
        GROUP BY category
    `);

    return result.rows;
};

export const getTurnoutByRegion = async () => {
    const result = await pool.query(`
        SELECT
            location AS label,
            ROUND(AVG(turnout))::INTEGER AS value
        FROM booths
        GROUP BY location
    `);

    return result.rows;
};

export const getTopIssues = async () => {
    const result = await pool.query(`
        SELECT
            title,
            severity
        FROM issues
        ORDER BY severity DESC
        LIMIT 5
    `);

    return result.rows;
};

export const getTopStrategies = async () => {
    const result = await pool.query(`
        SELECT
            title,
            progress
        FROM strategies
        ORDER BY progress DESC
        LIMIT 5
    `);

    return result.rows;
};

export const getCriticalBoothList = async () => {
    const result = await pool.query(`
        SELECT
            booth,
            location,
            turnout,
            change,
            status
        FROM booths
        WHERE status IN ('Critical', 'Pending')
        ORDER BY turnout ASC
    `);

    return result.rows;
};

export const getBoothStatusData = async () => {
    const result = await pool.query(`
        SELECT
            status AS label,
            COUNT(*) AS value
        FROM booths
        GROUP BY status
    `);

    return result.rows;
};

export const getBoothPerformanceData = async () => {
    const result = await pool.query(`
        SELECT
            location AS label,
            ROUND(AVG(turnout)) AS value
        FROM booths
        GROUP BY location
        ORDER BY value DESC
        LIMIT 10
    `);

    return result.rows;
};

export const getSentimentBreakdown = async () => {
    const result = await pool.query(`
        SELECT
            type AS label,
            COUNT(*)::INTEGER AS value
        FROM sentiments
        GROUP BY type
    `);

    return result.rows;
};

export const getTrendingTopics = async () => {
    const result = await pool.query(`
        SELECT
            title,
            type,
            value
        FROM sentiment_topics
        ORDER BY value DESC
        LIMIT 5
    `);

    return result.rows;
};
