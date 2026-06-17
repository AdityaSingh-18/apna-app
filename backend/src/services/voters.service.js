import { pool } from "../db/pool.js";

export const getVotersStats = async () => {
    const [
        totalVoters,
        maleVoters,
        femaleVoters,
        largestCategory,
    ] = await Promise.all([
        pool.query(`
            SELECT COUNT(*)::INT AS result
            FROM voters
        `),

        pool.query(`
            SELECT COUNT(*)::INT AS result
            FROM voters
            WHERE gender = 'M'
        `),

        pool.query(`
            SELECT COUNT(*)::INT AS result
            FROM voters
            WHERE gender = 'F'
        `),

        pool.query(`
            SELECT category
            FROM voters
            GROUP BY category
            ORDER BY COUNT(*) DESC
            LIMIT 1
        `),
    ]);

    return {
        totalVoters:
            totalVoters.rows[0]?.result ?? 0,

        maleVoters:
            maleVoters.rows[0]?.result ?? 0,

        femaleVoters:
            femaleVoters.rows[0]?.result ?? 0,

        largestCategory:
            largestCategory.rows[0]?.category ?? '-',
    };
};

const buildVotersFilters = ({
    search = '',
    gender,
    category,
    minAge,
    maxAge,
}) => {
    const conditions = [];
    const values = [];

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
    });

    const offset =
        (page - 1) * pageSize;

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

    const [votersResult, countResult] =
        await Promise.all([
            pool.query(
                votersQuery,
                values
            ),

            pool.query(
                countQuery,
                values.slice(
                    0,
                    values.length - 2
                )
            ),
        ]);
    
    const total = countResult.rows[0].total;

    return {
        voters:
            votersResult.rows,
        total,
        totalPages: Math.ceil(
            total / pageSize
        ),
    };
};

export const createVoter = async (voter) => {
    const result = await pool.query(
        `
        INSERT INTO voters
        (name, age, gender, contact, address, category)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *
        `,
        [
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
        ]
    );

    if (result.rowCount === 0) {
        throw new Error("Voter not found");
    }

    return result.rows[0];
};

export const deleteVoter = async (id) => {
    const result = await pool.query(`
        DELETE FROM voters 
        WHERE id = $1 
        RETURNING *
        `, 
        [id]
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
    });

    const categoryQuery = `
        SELECT
            category AS label,
            COUNT(*)::INT AS value
        FROM voters
        ${whereClause}
        GROUP BY category
        ORDER BY value DESC
    `;

    const ageQuery = `
        SELECT
            CASE
                WHEN age BETWEEN 18 AND 25 THEN '18-25'
                WHEN age BETWEEN 26 AND 35 THEN '26-35'
                WHEN age BETWEEN 36 AND 50 THEN '36-50'
                ELSE '50+'
            END AS label,
            COUNT(*)::INT AS value
        FROM voters
        ${whereClause}
        GROUP BY label
        ORDER BY label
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
