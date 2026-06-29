import { pool } from "../../db/pool.js";

export const getDashboardStats = async () => {
    const [
        totalVoters,
        totalBooths,
        criticalBooths,
        publicMood,
    ] = await Promise.all([
        pool.query(`
            SELECT COUNT(*)::INT AS result
            FROM voters
        `),

        pool.query(`
            SELECT COUNT(*)::INT as result
            FROM booths
        `),

        pool.query(`
            SELECT COUNT(*)::INT as result
            FROM booths
            WHERE status = 'Critical'
        `),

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
        `),
    ]);

    return {
        totalVoters: totalVoters.rows[0]?.result ?? 0,
        totalBooths: totalBooths.rows[0]?.result ?? 0,
        criticalBooths: criticalBooths.rows[0]?.result ?? 0,
        publicMood: publicMood.rows[0]?.category ?? '-',
    };
};

export const getVotersCategoryDistribution = async () => {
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
            GROUP BY category
        ) v ON c.label = v.label
        ORDER BY CASE c.label
            WHEN 'GEN' THEN 1
            WHEN 'OBC' THEN 2
            WHEN 'SC' THEN 3
            WHEN 'ST' THEN 4
        END
    `);

    return result.rows;
};

export const getTurnoutByRegion = async () => {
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
        GROUP BY regions.label
        ORDER BY
            CASE regions.label
                WHEN 'North' THEN 1
                WHEN 'Central' THEN 2
                WHEN 'South' THEN 3
                WHEN 'East' THEN 4
                WHEN 'West' THEN 5
            END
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
        GROUP BY statuses.label
        ORDER BY
            CASE statuses.label
                WHEN 'Active' THEN 1
                WHEN 'Critical' THEN 2
                WHEN 'Watch' THEN 3
                WHEN 'Pending' THEN 4
            END;
    `);

    return result.rows;
};

export const getBoothPerformanceData = async () => {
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
        GROUP BY performances.label
        ORDER BY
            CASE performances.label
                WHEN 'Strong' THEN 1
                WHEN 'Moderate' THEN 2
                WHEN 'Weak' THEN 3
                WHEN 'Unknown' THEN 4
            END;
    `);
    
    return result.rows;
};
    
export const getCriticalBoothsData = async () => {
    const result = await pool.query(`
        SELECT
            booth_number AS booth,
            location,
            turnout,
            status
        FROM booths
        WHERE status IN ('Critical', 'Pending')
        ORDER BY turnout ASC
    `);

    return result.rows;
};
    
export const getSentimentBreakdown = async () => {
    const result = await pool.query(`
        SELECT 'Positive' AS label, positive AS value
        FROM sentiment_overview

        UNION ALL

        SELECT 'Neutral' AS label, neutral AS value
        FROM sentiment_overview

        UNION ALL

        SELECT 'Negative' AS label, negative AS value
        FROM sentiment_overview

        ORDER BY
            CASE label
                WHEN 'Positive' THEN 1
                WHEN 'Neutral' THEN 2
                WHEN 'Negative' THEN 3
            END;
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
