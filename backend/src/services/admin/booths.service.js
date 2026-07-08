import { pool } from "../../db/pool.js";

export const getBoothsStats = async (userId) => {
    const [
        totalBooths,
        activeBooths,
        criticalBooths,
        avgTurnout,
    ] = await Promise.all([
        pool.query(`
            SELECT COUNT(*)::INT AS result
            FROM booths
            WHERE ($1::INT IS NULL OR user_id = $1)
        `, [userId ?? null]),

        pool.query(`
            SELECT COUNT(*)::INT AS result
            FROM booths
            WHERE status = 'Active'
            AND ($1::INT IS NULL OR user_id = $1)
        `, [userId ?? null]),

        pool.query(`
            SELECT COUNT(*)::INT AS result
            FROM booths
            WHERE status = 'Critical'
            AND ($1::INT IS NULL OR user_id = $1)
        `, [userId ?? null]),

       pool.query(`
            SELECT 
                COALESCE(ROUND(AVG(turnout)), 0)::INT AS result
            FROM booths
             WHERE ($1::INT IS NULL OR user_id = $1)
        `, [userId ?? null]),
    ]);

    return {
        totalBooths: totalBooths.rows[0]?.result ?? 0,
        activeBooths: activeBooths.rows[0]?.result ?? 0,
        criticalBooths: criticalBooths.rows[0]?.result ?? 0,
        averageTurnout: avgTurnout.rows[0]?.result ?? 0,
    };
};

const buildBoothsFilters = ({
    search = '',
    status,
    performance,
    minTurnout,
    maxTurnout,
    userId,
}) => {
    const conditions = [];
    const values = [];

    values.push(userId ?? null);
    conditions.push(`($1::INT IS NULL OR user_id = $1)`);
    
    if (search.trim()) {
        values.push(`%${search.trim()}%`);
        const index = values.length;

        conditions.push(`
            (
                CAST(booth_number AS TEXT) ILIKE $${index}
                OR location ILIKE $${index}
                OR region ILIKE $${index}
            )
        `);
    }

    if (status) {
        values.push(status);
        conditions.push(`status = $${values.length}`);
    }

    if (performance) {
        values.push(performance);
        conditions.push(`performance = $${values.length}`);
    }

    if (minTurnout !== undefined) {
        values.push(minTurnout);

        conditions.push(`
            (voted_count::FLOAT / NULLIF(total_voters, 0)) * 100 >= $${values.length}
        `);
    }

    if (maxTurnout !== undefined) {
        values.push(maxTurnout);

        conditions.push(`
            (voted_count::FLOAT / NULLIF(total_voters, 0)) * 100 <= $${values.length}
        `);
    }

    return {
        values,
        whereClause:
            conditions.length > 0
                ? `WHERE ${conditions.join(' AND ')}`
                : '',
    };
};

export const getBooths = async ({
    page = 1,
    pageSize = 10,

    search = '',
    status,
    performance,

    minTurnout,
    maxTurnout,

    userId,
}) => {
    const { values, whereClause } = buildBoothsFilters({
        search,
        status,
        performance,
        minTurnout,
        maxTurnout,
        userId,
    });

    const offset = (page - 1) * pageSize;

    values.push(pageSize);
    const limitIndex = values.length;

    values.push(offset);
    const offsetIndex = values.length;

    const boothsQuery = `
        SELECT *
        FROM booths
        ${whereClause}
        ORDER BY id DESC
        LIMIT $${limitIndex}
        OFFSET $${offsetIndex}
    `;

    const countQuery = `
        SELECT COUNT(*)::INT AS total
        FROM booths
        ${whereClause}
    `;
    
    const totalQuery = `
        SELECT COUNT(*)::INT AS total
        FROM booths
        WHERE ($1::INT IS NULL OR user_id = $1)
    `;

    const [boothsResult, countResult, totalResult] = await Promise.all([
        pool.query(boothsQuery, values),
        pool.query(countQuery, values.slice(0, values.length - 2)),
        pool.query(totalQuery, [userId ?? null]),
    ]);

    const booths = boothsResult.rows.map(mapBooth);
    const found = countResult.rows[0].total;
    const total = totalResult.rows[0].total;

    return {
        booths,
        found,
        total,
        totalPages: Math.ceil(found / pageSize),
    };
};

export const createBooth = async (booth) => {
    const turnout =
        booth.totalVoters > 0
            ? Math.round((booth.votedCount / booth.totalVoters) * 100)
            : 0;

    const result = await pool.query(
        `
        INSERT INTO booths
        (
            user_id,
            booth_number,
            location,
            region,
            total_voters,
            voted_count,
            turnout,
            status,
            performance
        )
        VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
        RETURNING *
        `,
        [
            booth.userId,
            booth.boothNumber,
            booth.location,
            booth.region,
            booth.totalVoters,
            booth.votedCount,
            turnout,
            booth.status,
            booth.performance,
        ]
    );

    const created = mapBooth(result.rows[0]);
    await insertBoothHistory(created.id, turnout);

    return created;
};

export const updateBooth = async (id, booth) => {
    const turnout =
        booth.totalVoters > 0
            ? Math.round((booth.votedCount / booth.totalVoters) * 100)
            : 0;

    const result = await pool.query(
        `
        UPDATE booths
        SET
            booth_number = $1,
            location = $2,
            region = $3,
            total_voters = $4,
            voted_count = $5,
            turnout = $6,
            status = $7,
            performance = $8,
            updated_at = NOW()
        WHERE id = $9
        AND ($10::INT IS NULL OR user_id = $10)
        RETURNING *
        `,
        [
            booth.boothNumber,
            booth.location,
            booth.region,
            booth.totalVoters,
            booth.votedCount,
            turnout,
            booth.status,
            booth.performance,
            id,
            booth.userId ?? null,
        ]
    );

    if (result.rowCount === 0) {
        throw new Error("Booth not found");
    }

    const updated = mapBooth(result.rows[0]);
    await insertBoothHistory(id, turnout);

    return updated;
};

export const deleteBooth = async (id, userId) => {
    const result = await pool.query(
        `
        DELETE FROM booths 
        WHERE id = $1
        AND ($2::INT IS NULL OR user_id = $2)
        RETURNING *
        `,
        [id, userId ?? null]
    );

    if (result.rowCount === 0) {
        throw new Error("Booth not found");
    }

    return true;
};

const insertBoothHistory = async (boothId, turnout) => {
    await pool.query(
        `
        INSERT INTO booth_turnout_history (booth_id, turnout)
        VALUES ($1, $2)
        `,
        [boothId, turnout]
    );
};

/* const getWeeklyTurnoutChange = async (boothId) => {
    const currentResult = await pool.query(
        `SELECT turnout FROM booths WHERE id = $1`,
        [boothId]
    );

    const currentTurnout = currentResult.rows[0]?.turnout ?? 0;

    const lastWeekResult = await pool.query(
        `
        SELECT turnout
        FROM booth_turnout_history
        WHERE booth_id = $1
          AND created_at <= NOW() - INTERVAL '7 days'
        ORDER BY created_at DESC
        LIMIT 1
        `,
        [boothId]
    );

    const lastWeekTurnout = lastWeekResult.rows[0]?.turnout ?? 0;
    return currentTurnout - lastWeekTurnout;
};
 */

export const getBoothsCharts = async ({
    search = '',
    status,
    performance,
    minTurnout,
    maxTurnout,
    userId,
}) => {
    const { values, whereClause } = buildBoothsFilters({
        search,
        status,
        performance,
        minTurnout,
        maxTurnout,
        userId,
    });

    const statusQuery = `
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
            ${whereClause ? whereClause.replace('WHERE', 'AND') : ''}
        GROUP BY statuses.label
        ORDER BY
            CASE statuses.label
                WHEN 'Active' THEN 1
                WHEN 'Critical' THEN 2
                WHEN 'Watch' THEN 3
                WHEN 'Pending' THEN 4
            END
    `;

    const performanceQuery = `
        WITH filtered_booths AS (
            SELECT performance
            FROM booths
            ${whereClause}
        )

        SELECT
            performances.label,
            COALESCE(
                ROUND(
                    COUNT(f.performance) * 100.0 /
                    NULLIF((SELECT COUNT(*) FROM filtered_booths), 0)
                ),
                0
            )::INT AS value
        FROM (
            VALUES
                ('Strong'),
                ('Moderate'),
                ('Weak'),
                ('Unknown')
        ) AS performances(label)
        LEFT JOIN filtered_booths f
            ON f.performance = performances.label
        GROUP BY performances.label
        ORDER BY
            CASE performances.label
                WHEN 'Strong' THEN 1
                WHEN 'Moderate' THEN 2
                WHEN 'Weak' THEN 3
                WHEN 'Unknown' THEN 4
            END
    `;

    const regionQuery = `
        SELECT
            regions.label,
            COALESCE(
                ROUND(AVG(b.turnout)),
                0
            )::INT AS value
        FROM (
            VALUES
                ('North'),
                ('Central'),
                ('South'),
                ('East'),
                ('West')
        ) AS regions(label)
        LEFT JOIN booths b
            ON b.region = regions.label
            ${whereClause ? whereClause.replace('WHERE', 'AND') : ''}
        GROUP BY regions.label
        ORDER BY
            CASE regions.label
                WHEN 'North' THEN 1
                WHEN 'Central' THEN 2
                WHEN 'South' THEN 3
                WHEN 'East' THEN 4
                WHEN 'West' THEN 5
            END
    `;

    const [
        statusResult,
        performanceResult,
        regionResult,
    ] = await Promise.all([
        pool.query(statusQuery, values),
        pool.query(performanceQuery, values),
        pool.query(regionQuery, values),
    ]);

    return {
        statusData: statusResult.rows,
        performanceData: performanceResult.rows,
        regionTurnoutData: regionResult.rows,
    };
};

const mapBooth = (row) => ({
    id: row.id,
    boothNumber: row.booth_number,
    location: row.location,
    region: row.region,
    totalVoters: row.total_voters ?? 0,
    votedCount: row.voted_count ?? 0,
    turnout: row.turnout ?? 0,
    status: row.status,
    performance: row.performance,
});