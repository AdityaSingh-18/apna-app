import { pool } from "./pool.js";

export const initDB = async () => {

    // ADMINS
    await pool.query(`
        CREATE TABLE IF NOT EXISTS admins (
            id SERIAL PRIMARY KEY,

            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,

            contact VARCHAR(20) UNIQUE NOT NULL,

            role VARCHAR(20) NOT NULL DEFAULT 'Admin'
                CHECK (role IN ('Super Admin', 'Admin')),

            status VARCHAR(20) NOT NULL DEFAULT 'Active'
                CHECK (status IN ('Active', 'Inactive')),

            profile_image TEXT,

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
        );
    `);

    await pool.query(`
        CREATE TABLE IF NOT EXISTS pending_admins (
            id SERIAL PRIMARY KEY,

            email VARCHAR(255) UNIQUE NOT NULL,

            created_at TIMESTAMP DEFAULT NOW()
        );
    `);

    // USERS
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,

            name VARCHAR(255) NOT NULL,
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,

            title VARCHAR(255),
            age INTEGER,
            contact VARCHAR(20) UNIQUE NOT NULL,

            experience_years INTEGER DEFAULT 0,
            party VARCHAR(100),
            location VARCHAR(255),

            profile_image TEXT,
            status VARCHAR(20) NOT NULL DEFAULT 'Active'
                CHECK (status IN ('Active', 'Inactive')),

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
        );
    `);

    // VOTERS
    await pool.query(`
        CREATE TABLE IF NOT EXISTS voters (
            id SERIAL PRIMARY KEY,

            user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,

            name VARCHAR(255) NOT NULL,
            age INTEGER NOT NULL,
            gender VARCHAR(20),
            contact VARCHAR(13) NOT NULL CHECK (contact ~ '^([+]91)?[0-9]{10}$'),
            
            address TEXT NOT NULL,
            category VARCHAR(20),

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
        );
    `);

    // BOOTHS
    await pool.query(`
        CREATE TABLE IF NOT EXISTS booths (
            id SERIAL PRIMARY KEY,

            user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,

            booth_number VARCHAR(255) NOT NULL,
            location TEXT NOT NULL,
            region VARCHAR(20),

            total_voters INTEGER DEFAULT 0,
            voted_count INTEGER DEFAULT 0,

            turnout INTEGER DEFAULT 0
                CHECK (turnout >= 0 AND turnout <= 100),

            status VARCHAR(50),
            performance VARCHAR(50),

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
        );
    `);

    // BOOTH TURNOUT HISTORY
    await pool.query(`
       CREATE TABLE IF NOT EXISTS booth_turnout_history (
            id SERIAL PRIMARY KEY,
            booth_id INTEGER NOT NULL REFERENCES booths(id) ON DELETE CASCADE,

            turnout INTEGER NOT NULL CHECK (turnout >= 0 AND turnout <= 100),

            created_at TIMESTAMP DEFAULT NOW()
        );
    `);

    // SENTIMENT OVERVIEW
    await pool.query(`
        CREATE TABLE IF NOT EXISTS sentiment_overview (
            id SERIAL PRIMARY KEY,

            user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,

            positive INTEGER DEFAULT 0
                CHECK (positive >= 0 AND positive <= 100),
            neutral INTEGER DEFAULT 0
                CHECK (neutral >= 0 AND neutral <= 100),
            negative INTEGER DEFAULT 0
                CHECK (negative >= 0 AND negative <= 100),

            overall INTEGER DEFAULT 0
                CHECK (overall >= 0 AND overall <= 100),
            weekly_change INTEGER DEFAULT 0,

            updated_at TIMESTAMP DEFAULT NOW()
        );
    `);

    // SENTIMENT TOPICS
    await pool.query(`
        CREATE TABLE IF NOT EXISTS sentiment_topics (
            id SERIAL PRIMARY KEY,
            
            user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,

            title TEXT NOT NULL,
            description TEXT,
            type VARCHAR(20),

            percentage INTEGER DEFAULT 0
                CHECK (percentage >= 0 AND percentage <= 100),
            status VARCHAR(20),

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
        );
    `);

    // ISSUES
    await pool.query(`
        CREATE TABLE IF NOT EXISTS major_issues (
            id SERIAL PRIMARY KEY,
            
            user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,

            title TEXT NOT NULL,
            description TEXT NOT NULL,
            mentions INTEGER DEFAULT 0 NOT NULL,

            percentage INTEGER DEFAULT 0 NOT NULL
                CHECK (percentage >= 0 AND percentage <= 100),
            status VARCHAR(20),

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
        );
    `);

    // STRATEGIES
    await pool.query(`
        CREATE TABLE IF NOT EXISTS key_strategies (
            id SERIAL PRIMARY KEY,

            user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,

            title TEXT NOT NULL,
            description TEXT NOT NULL,

            progress INTEGER DEFAULT 0
                CHECK (progress >= 0 AND progress <= 100),
            
            priority VARCHAR(20),
            status VARCHAR(20),

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
        );
    `);

    // INDEXES
    await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_voters_user_id
        ON voters(id);
    `);

    await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_issues_user_id
        ON major_issues(id);
    `);
    
    await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_strategies_user_id
        ON key_strategies(id);
    `);

    await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_booths_user_id
        ON booths(id);
    `);
        
    await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_sentiment_overview_user_id
        ON sentiment_overview(user_id);
    `);

    await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_sentiment_topics_user_id
        ON sentiment_topics(id);
    `);

    await pool.query(`
        CREATE INDEX IF NOT EXISTS idx_booth_history_booth_time
        ON booth_turnout_history (booth_id, created_at DESC);
    `);
};
