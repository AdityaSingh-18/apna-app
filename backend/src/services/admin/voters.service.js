import { pool } from "../../db/pool.js";

export const getVotersStats = async (userId) => {
    const [
        totalVoters,
        maleVoters,
        femaleVoters,
        largestCategory,
    ] = await Promise.all([
        pool.query(`
            SELECT COUNT(*)::INT AS result
            FROM voters
            WHERE ($1::INT IS NULL OR user_id = $1)
        `, [userId ?? null]),

        pool.query(`
            SELECT COUNT(*)::INT AS result
            FROM voters
            WHERE gender = 'M'
            AND ($1::INT IS NULL OR user_id = $1)
        `, [userId ?? null]),

        pool.query(`
            SELECT COUNT(*)::INT AS result
            FROM voters
            WHERE gender = 'F'
            AND ($1::INT IS NULL OR user_id = $1)
        `, [userId ?? null]),

        pool.query(`
            SELECT category
            FROM voters
            WHERE ($1::INT IS NULL OR user_id = $1)
            GROUP BY category
            ORDER BY COUNT(*) DESC
            LIMIT 1
        `, [userId ?? null]),
    ]);

    return {
        totalVoters: totalVoters.rows[0]?.result ?? 0,
        maleVoters: maleVoters.rows[0]?.result ?? 0,
        femaleVoters: femaleVoters.rows[0]?.result ?? 0,
        largestCategory: largestCategory.rows[0]?.category ?? '-',
    };
};

const buildVotersFilters = ({
    search = '',
    gender,
    category,
    minAge,
    maxAge,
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
                name ILIKE $${index}
                OR contact ILIKE $${index}
                OR address ILIKE $${index}
                OR category ILIKE $${index}
            )
        `);
    }

    if (gender) {
        values.push(gender);

        conditions.push(
            `gender = $${values.length}`
        );
    }

    if (category) {
        values.push(category);

        conditions.push(
            `category = $${values.length}`
        );
    }

    if (minAge !== undefined) {
        values.push(minAge);

        conditions.push(
            `age >= $${values.length}`
        );
    }

    if (maxAge !== undefined) {
        values.push(maxAge);

        conditions.push(
            `age <= $${values.length}`
        );
    }

    return {
        values,
        whereClause:
            conditions.length > 0
                ? `WHERE ${conditions.join(' AND ')}`
                : '',
    };
};

export const getVoters = async ({
    page = 1,
    pageSize = 10,

    search = '',
    gender,
    category,

    minAge,
    maxAge,

    userId,
}) => {
    const { values, whereClause } = buildVotersFilters({
        search,
        gender,
        category,
        minAge,
        maxAge,
        userId,
    });

    const offset = (page - 1) * pageSize;

    values.push(pageSize);
    const limitIndex = values.length;

    values.push(offset);
    const offsetIndex = values.length;

    const votersQuery = `
        SELECT *
        FROM voters
        ${whereClause}
        ORDER BY id DESC
        LIMIT $${limitIndex}
        OFFSET $${offsetIndex}
    `;

    const countQuery = `
        SELECT COUNT(*)::INT AS total
        FROM voters
        ${whereClause}
    `;
        
    const totalQuery = `
        SELECT COUNT(*)::INT as total
        FROM voters
        WHERE ($1::INT IS NULL OR user_id = $1)
    `;
        
    const [votersResult, countResult, totalResult] = await Promise.all([
        pool.query(votersQuery, values),
        pool.query(countQuery, values.slice(0, values.length - 2)),
        pool.query(totalQuery, [userId ?? null]),
    ]);
    
    const voters = votersResult.rows;
    const found = countResult.rows[0].total;
    const total = totalResult.rows[0].total;

    return {
        voters,
        found,
        total,
        totalPages: Math.ceil(found / pageSize),
    };
};

export const createVoter = async (voter) => {
    const result = await pool.query(
        `
        INSERT INTO voters
        (user_id, name, age, gender, contact, address, category)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *
        `,
        [
            voter.userId,
            voter.name,
            voter.age,
            voter.gender,
            voter.contact,
            voter.address,
            voter.category,
        ]
    );

    return result.rows[0];
};

export const updateVoter = async (id, voter) => {
    const result = await pool.query(
        `
        UPDATE voters
        SET
            name = $1,
            age = $2,
            gender = $3,
            contact = $4,
            address = $5,
            category = $6,
            updated_at = NOW()
        WHERE id = $7
        AND ($8::INT IS NULL OR user_id = $8)
        RETURNING *
        `,
        [
            voter.name,
            voter.age,
            voter.gender,
            voter.contact,
            voter.address,
            voter.category,
            id,
            voter.userId ?? null,
        ]
    );

    if (result.rowCount === 0) {
        throw new Error("Voter not found");
    }

    return result.rows[0];
};

export const deleteVoter = async (id, userId) => {
    const result = await pool.query(`
            DELETE FROM voters
            WHERE id = $1
            AND ($2::INT IS NULL OR user_id = $2)
            RETURNING *
        `, 
        [id, userId ?? null]
    );

    if (result.rowCount === 0) {
        throw new Error("Voter not found");
    }

    return true;
};

export const getVotersCharts = async ({
    search = '',
    gender,
    category,
    minAge,
    maxAge,
    userId,
}) => {
    const {
        values,
        whereClause,
    } = buildVotersFilters({
        search,
        gender,
        category,
        minAge,
        maxAge,
        userId,
    });

    const categoryQuery = `
        SELECT
            categories.label,
            COALESCE(COUNT(v.category), 0)::INT AS value
        FROM (
            VALUES
                ('GEN'),
                ('OBC'),
                ('SC'),
                ('ST')
        ) AS categories(label)
        LEFT JOIN voters v
            ON v.category = categories.label
        ${whereClause ? whereClause.replace('WHERE', 'AND') : ''}
        GROUP BY categories.label
        ORDER BY
            CASE categories.label
                WHEN 'GEN' THEN 1
                WHEN 'OBC' THEN 2
                WHEN 'SC' THEN 3
                WHEN 'ST' THEN 4
            END
    `;

    const ageQuery = `
        WITH voter_ages AS (
            SELECT
                CASE
                    WHEN age BETWEEN 18 AND 25 THEN '18-25'
                    WHEN age BETWEEN 26 AND 35 THEN '26-35'
                    WHEN age BETWEEN 36 AND 50 THEN '36-50'
                    ELSE '50+'
                END AS age_group
            FROM voters
            ${whereClause}
        )

        SELECT
            age_groups.label,
            COALESCE(
                ROUND(
                    COUNT(v.age_group) * 100.0
                    / NULLIF((SELECT COUNT(*) FROM voter_ages), 0)
                ),
                0
            )::INT AS value
        FROM (
            VALUES
                ('18-25'),
                ('26-35'),
                ('36-50'),
                ('50+')
        ) AS age_groups(label)
        LEFT JOIN voter_ages v
            ON v.age_group = age_groups.label
        GROUP BY age_groups.label
        ORDER BY
            CASE age_groups.label
                WHEN '18-25' THEN 1
                WHEN '26-35' THEN 2
                WHEN '36-50' THEN 3
                WHEN '50+' THEN 4
            END
    `;

    const [
        categoryResult,
        ageResult,
    ] = await Promise.all([
        pool.query(categoryQuery, values),
        pool.query(ageQuery, values),
    ]);

    return {
        categoryData: categoryResult.rows,
        ageGroupData: ageResult.rows,
    };
};

export const uploadVoters = async (voters, userId) => {
    if (!voters.length) {
        return 0;
    }

    const values = [];
    const placeholders = [];

    voters.forEach(
        (voter, index) => {
            const offset = index * 7;

            placeholders.push(`
                (
                    $${offset + 1},
                    $${offset + 2},
                    $${offset + 3},
                    $${offset + 4},
                    $${offset + 5},
                    $${offset + 6},
                    $${offset + 7}
                )
            `);

            values.push(
                voter.name,
                voter.age,
                voter.gender,
                voter.contact,
                voter.address,
                voter.category,
                userId,
            );
        }
    );

    const result = await pool.query(
        `
        INSERT INTO voters
        (
            name,
            age,
            gender,
            contact,
            address,
            category,
            user_id
        )
        VALUES
        ${placeholders.join(",")}
        `,
        values
    );

    return result.rows[0];
};

export const getDuplicateVoters = async (
    voters,
    userId
) => {
    if (!voters.length) {
        return [];
    }

    const conditions = [];
    const values = [];

    voters.forEach(
        (voter, index) => {
            values.push(
                voter.name,
                voter.contact,
                userId ?? null
            );

            const nameIndex = index * 3 + 1;
            const contactIndex = index * 3 + 2;
            const userIdIndex = index * 3 + 3;

            conditions.push(`(
                name = $${nameIndex} 
                AND contact = $${contactIndex})
                AND ($${userIdIndex}::INT IS NULL OR user_id = $${userIdIndex})
            `);
        }
    );

    const result = await pool.query(
        `
        SELECT
            name,
            contact
        FROM voters
        WHERE ${conditions.join(" OR ")}
        `,
        values
    );

    return result.rows;
};
