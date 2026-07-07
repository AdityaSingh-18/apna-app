import { pool } from "../../db/pool.js";

export const getDashboardStats = async (userId) => {
    const [
        totalVoters,
        totalBooths,
        criticalBooths,
        publicMood,
    ] = await Promise.all([
        pool.query(`
            SELECT COUNT(*)::INT AS result
            FROM voters
            WHERE ($1::INT IS NULL OR user_id = $1)
        `,[userId ?? null]),

        pool.query(`
            SELECT COUNT(*)::INT as result
            FROM booths
            WHERE ($1::INT IS NULL OR user_id = $1)
        `,[userId ?? null]),

        pool.query(`
            SELECT COUNT(*)::INT as result
            FROM booths
            WHERE status = 'Critical' 
            AND ($1::INT IS NULL OR user_id = $1)
        `,[userId ?? null]),

        pool.query(`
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
            WHERE ($1::INT IS NULL OR user_id = $1)
        `,[userId ?? null]),
    ]);

    return {
        totalVoters: totalVoters.rows[0]?.result ?? 0,
        totalBooths: totalBooths.rows[0]?.result ?? 0,
        criticalBooths: criticalBooths.rows[0]?.result ?? 0,
        publicMood: publicMood.rows[0]?.category ?? '-',
    };
};

export const getVotersCategoryDistribution = async (userId) => {
    const result = await pool.query(`
        WITH categories AS (
            SELECT 'GEN' AS label
            UNION ALL
            SELECT 'OBC'
            UNION ALL
            SELECT 'SC'
            UNION ALL
            SELECT 'ST'
        )
        SELECT
            c.label,
            COALESCE(v.value, 0)::INT AS value
        FROM categories c
        LEFT JOIN (
            SELECT
                category AS label,
                COUNT(*) AS value
            FROM voters
            WHERE ($1::INT IS NULL OR user_id = $1)
            GROUP BY category
        ) v ON c.label = v.label
        ORDER BY CASE c.label
            WHEN 'GEN' THEN 1
            WHEN 'OBC' THEN 2
            WHEN 'SC' THEN 3
            WHEN 'ST' THEN 4
        END
    `,[userId ?? null]);

    return result.rows;
};

export const getTurnoutByRegion = async (userId) => {
    const result = await pool.query(`
        SELECT
            regions.label,
            COALESCE(ROUND(AVG(b.turnout)), 0)::INT AS value
        FROM (
            VALUES
                ('Central'),
                ('North'),
                ('South'),
                ('East'),
                ('West')
        ) AS regions(label)
        LEFT JOIN booths b
            ON b.region = regions.label
            AND ($1::INT IS NULL OR b.user_id = $1)
        GROUP BY regions.label
        ORDER BY
            CASE regions.label
                WHEN 'North' THEN 1
                WHEN 'Central' THEN 2
                WHEN 'South' THEN 3
                WHEN 'East' THEN 4
                WHEN 'West' THEN 5
            END
    `,[userId ?? null]);

    return result.rows;
};

export const getTopIssues = async (userId) => {
    const result = await pool.query(`
        SELECT
            title,
            percentage
        FROM major_issues
        WHERE ($1::INT IS NULL OR user_id = $1)
        ORDER BY percentage DESC
        LIMIT 5
    `,[userId ?? null]);

    return result.rows;
};

export const getTopStrategies = async (userId) => {
    const result = await pool.query(`
        SELECT
            title,
            progress
        FROM key_strategies
        WHERE ($1::INT IS NULL OR user_id = $1)
        ORDER BY progress DESC
        LIMIT 5
    `,[userId ?? null]);

    return result.rows;
};

export const getBoothStatusData = async () => {
    const result = await pool.query(`
       SELECT
            statuses.label,
            COALESCE(COUNT(b.status), 0)::INT AS value
        FROM (
            VALUES
                ('Active'),
                ('Critical'),
                ('Watch'),
                ('Pending')
        ) AS statuses(label)
        LEFT JOIN booths b
            ON b.status = statuses.label
            WHERE ($1::INT IS NULL OR user_id = $1)
        GROUP BY statuses.label
        ORDER BY
            CASE statuses.label
                WHEN 'Active' THEN 1
                WHEN 'Critical' THEN 2
                WHEN 'Watch' THEN 3
                WHEN 'Pending' THEN 4
            END
    `,[userId ?? null]);

    return result.rows;
};

export const getBoothPerformanceData = async (userId) => {
    const result = await pool.query(`
        SELECT
            performances.label,
            COALESCE(COUNT(b.performance), 0)::INT AS value
        FROM (
            VALUES
                ('Strong'),
                ('Moderate'),
                ('Weak'),
                ('Unknown')
        ) AS performances(label)
        LEFT JOIN booths b
            ON b.performance = performances.label       
            WHERE ($1::INT IS NULL OR user_id = $1)
        GROUP BY performances.label
        ORDER BY
            CASE performances.label
                WHEN 'Strong' THEN 1
                WHEN 'Moderate' THEN 2
                WHEN 'Weak' THEN 3
                WHEN 'Unknown' THEN 4
            END
    `,[userId ?? null]);
    
    return result.rows;
};
    
export const getCriticalBoothsData = async (userId) => {
    const result = await pool.query(`
        SELECT
            booth_number AS booth,
            location,
            turnout,
            status
        FROM booths
        WHERE status IN ('Critical', 'Pending') 
        AND ($1::INT IS NULL OR user_id = $1)
        ORDER BY turnout ASC
    `,[userId ?? null]);

    return result.rows;
};
    
export const getSentimentBreakdown = async (userId) => {
    const result = await pool.query(`
        WITH sentiment AS (
            SELECT *
            FROM sentiment_overview
            WHERE ($1::INT IS NULL OR user_id = $1)
        )
        SELECT 'Positive' AS label, positive AS value
        UNION ALL
        SELECT 'Neutral' AS label, neutral AS value
        UNION ALL
        SELECT 'Negative' AS label, negative AS value

        ORDER BY
            CASE label
                WHEN 'Positive' THEN 1
                WHEN 'Neutral' THEN 2
                WHEN 'Negative' THEN 3
            END
    `,[userId ?? null]);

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
        WHERE ($1::INT IS NULL OR user_id = $1)
        ORDER BY percentage DESC
        LIMIT 5
    `,[userId ?? null]);

    return result.rows;
};
