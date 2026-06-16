import { pool } from "../db/pool.js";

export const getTotalVoters = async () => {
    const result = await pool.query(`
        SELECT COUNT(*) as result
        FROM voters
    `);

    return Number(result.rows[0]?.result ?? 0);
};

export const getTotalBooths = async () => {
    const result = await pool.query(`
        SELECT COUNT(*) as result
        FROM booths
    `);

    return Number(result.rows[0]?.result ?? 0);
};

export const getCriticalBoothsCount = async () => {
    const result = await pool.query(`
        SELECT COUNT(*) as result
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
                        positive +
                        neutral +
                        negative
                    ) / 3.0
                )
            ),
            0
        ) as result
        FROM sentiment_overview
    `);

    return Number(result.rows[0]?.result ?? 0);
};

export const getVotersCategoryDistribution = async () => {
    const result = await pool.query(`
        SELECT
            category as label,
            COUNT(*)::INTEGER as value
        FROM voters
        GROUP BY category
    `);

    return result.rows;
};

export const getTurnoutByRegion = async () => {
    const result = await pool.query(`
        SELECT
            region as label,
            ROUND(AVG(turnout))::INTEGER as value
        FROM booths
        GROUP BY region
    `);

    return result.rows;
};

export const getTopIssues = async () => {
    const result = await pool.query(`
        SELECT
            title,
            percentage
        FROM major_issues
        ORDER BY percentage DESC
        LIMIT 5
    `);

    return result.rows;
};

export const getTopStrategies = async () => {
    const result = await pool.query(`
        SELECT
            title,
            progress
        FROM key_strategies
        ORDER BY progress DESC
        LIMIT 5
    `);

    return result.rows;
};

export const getBoothStatusData = async () => {
    const result = await pool.query(`
        SELECT
            status as label,
            COUNT(*)::INTEGER as value
        FROM booths
        GROUP BY status
    `);

    return result.rows;
};

export const getBoothPerformanceData = async () => {
    const result = await pool.query(`
        SELECT
            region as label,
            ROUND(AVG(turnout))::INTEGER as value
        FROM booths
        GROUP BY region
        ORDER BY ROUND(AVG(turnout)) DESC
    `);
    
    return result.rows;
};
    
export const getCriticalBoothsData = async () => {
    const result = await pool.query(`
        SELECT
            booth_number AS booth,
            location,
            turnout,
            status,
            weekly_change AS change
        FROM booths
        WHERE status IN ('Critical', 'Pending')
        ORDER BY turnout ASC
    `);

    return result.rows;
};
    
export const getSentimentBreakdown = async () => {
    const result = await pool.query(`
        SELECT
            positive,
            neutral,
            negative
        FROM sentiment_overview
        ORDER BY
            positive DESC,
            neutral DESC,
            negative DESC
        LIMIT 1
    `);

    return result.rows[0] ?? {
        positive: 0,
        neutral: 0,
        negative: 0,
    };
};

export const getTrendingTopics = async () => {
    const result = await pool.query(`
        SELECT
            title,
            type,
            percentage
        FROM sentiment_topics
        ORDER BY percentage DESC
        LIMIT 5
    `);

    return result.rows;
};
