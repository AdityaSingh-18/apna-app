import { pool } from "./pool.js";

export const initDB = async () => {

    /* // ADMINS
    await pool.query(`
        CREATE TABLE IF NOT EXISTS admins (
            id SERIAL PRIMARY KEY,

            full_name VARCHAR(255) NOT NULL,
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,

            profile_image TEXT,

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
        );
    `);

    // USERS
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,

            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,

            name VARCHAR(255) NOT NULL,
            title VARCHAR(255),

            age INTEGER,

            experience_years INTEGER DEFAULT 0,

            party VARCHAR(100),
            location VARCHAR(255),

            profile_image TEXT,

            is_active BOOLEAN DEFAULT TRUE,

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
        );
    `); */

    // VOTERS
    await pool.query(`
        CREATE TABLE IF NOT EXISTS voters (
            id SERIAL PRIMARY KEY,

            name VARCHAR(255) NOT NULL,

            age INTEGER,
            gender VARCHAR(20),

            category VARCHAR(50),

            location VARCHAR(255),

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
        );
    `);

    // BOOTHS
    await pool.query(`
        CREATE TABLE IF NOT EXISTS booths (
            id SERIAL PRIMARY KEY,

            booth_name VARCHAR(255) NOT NULL,

            location TEXT,

            turnout INTEGER DEFAULT 0
                CHECK (turnout >= 0 AND turnout <= 100),

            status VARCHAR(50),

            performance VARCHAR(50),

            booth_image TEXT,

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
        );
    `);

    // SENTIMENT OVERVIEW
    await pool.query(`
        CREATE TABLE IF NOT EXISTS sentiment_overview (
            id SERIAL PRIMARY KEY,

            overall_mood INTEGER DEFAULT 0
                CHECK (overall_mood >= 0 AND overall_mood <= 100),

            positive_percentage INTEGER DEFAULT 0
                CHECK (positive_percentage >= 0 AND positive_percentage <= 100),

            neutral_percentage INTEGER DEFAULT 0
                CHECK (neutral_percentage >= 0 AND neutral_percentage <= 100),

            negative_percentage INTEGER DEFAULT 0
                CHECK (negative_percentage >= 0 AND negative_percentage <= 100),

            weekly_change INTEGER DEFAULT 0,

            updated_at TIMESTAMP DEFAULT NOW()
        );
    `);

    // SENTIMENT TOPICS
    await pool.query(`
        CREATE TABLE IF NOT EXISTS sentiment_topics (
            id SERIAL PRIMARY KEY,

            title VARCHAR(255) NOT NULL,

            description TEXT,

            sentiment_type VARCHAR(50),

            percentage INTEGER DEFAULT 0
                CHECK (percentage >= 0 AND percentage <= 100),

            status VARCHAR(50),

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
        );
    `);

    // ISSUES
    await pool.query(`
        CREATE TABLE IF NOT EXISTS issues (
            id SERIAL PRIMARY KEY,

            title VARCHAR(255) NOT NULL,

            severity INTEGER DEFAULT 0
                CHECK (severity >= 0 AND severity <= 100),

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
        );
    `);

    // STRATEGIES
    await pool.query(`
        CREATE TABLE IF NOT EXISTS strategies (
            id SERIAL PRIMARY KEY,

            title VARCHAR(255) NOT NULL,

            progress INTEGER DEFAULT 0
                CHECK (progress >= 0 AND progress <= 100),

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
        );
    `);

    /* // SOCIAL
    await pool.query(`
        CREATE TABLE IF NOT EXISTS social (
            user_id INTEGER PRIMARY KEY
                REFERENCES users(id)
                ON DELETE CASCADE,

            reach INTEGER DEFAULT 0,

            engagement INTEGER DEFAULT 0,

            followers INTEGER DEFAULT 0,

            sentiment_score INTEGER DEFAULT 0
                CHECK (sentiment_score >= 0 AND sentiment_score <= 100),

            updated_at TIMESTAMP DEFAULT NOW()
        );
    `); */

    // INDEXES
    await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_voters_user_id
        ON voters(id);
    `);

    await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_booths_user_id
        ON booths(id);
    `);

    await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_sentiment_topics_user_id
        ON sentiment_topics(id);
    `);

    await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_issues_user_id
        ON issues(id);
    `);

    await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_strategies_user_id
        ON strategies(id);
    `);
};
