const { Pool: NeonPool, neonConfig } = require('@neondatabase/serverless');
const { Pool: PgPool } = require('pg');
const { loadEnvConfig } = require('@next/env');
const ws = require('ws');

loadEnvConfig(process.cwd());

neonConfig.webSocketConstructor = ws;

function isLocalConnectionString(connectionString) {
  try {
    const parsed = new URL(connectionString);
    return ['localhost', '127.0.0.1', '::1'].includes(parsed.hostname);
  } catch {
    return false;
  }
}

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error('DATABASE_URL is required to run scripts/setup-database.js');
}

const pool = isLocalConnectionString(connectionString)
  ? new PgPool({
      connectionString,
      connectionTimeoutMillis: 30000,
      ssl: false,
    })
  : new NeonPool({
      connectionString,
      connectionTimeoutMillis: 30000,
    });

async function setupDatabase() {
  console.log('Setting up VCM Store database...\n');

  try {
    console.log(`Using database: ${connectionString}\n`);

    console.log('Ensuring pgcrypto extension...');
    await pool.query(`CREATE EXTENSION IF NOT EXISTS pgcrypto`);

    // Create users table
    console.log('Creating users table...');
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash TEXT,
        is_admin BOOLEAN NOT NULL DEFAULT FALSE,
        subscription_tier TEXT NOT NULL DEFAULT 'free',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create products table
    console.log('Creating products table...');
    await pool.query(`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        slug VARCHAR(255) UNIQUE NOT NULL,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        type VARCHAR(50) NOT NULL,
        price_type VARCHAR(20) NOT NULL,
        price DECIMAL(10, 2) DEFAULT 0,
        thumbnail_url TEXT,
        download_url TEXT,
        external_url TEXT,
        visibility VARCHAR(20) DEFAULT 'public',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create posts table
    console.log('Creating posts table...');
    await pool.query(`
      CREATE TABLE IF NOT EXISTS posts (
        id SERIAL PRIMARY KEY,
        slug VARCHAR(255) UNIQUE NOT NULL,
        title VARCHAR(255) NOT NULL,
        excerpt TEXT,
        content TEXT,
        cover_image_url TEXT,
        tags TEXT[],
        status VARCHAR(20) DEFAULT 'draft',
        published_at TIMESTAMP,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create entitlements table
    console.log('Creating entitlements table...');
    await pool.query(`
      CREATE TABLE IF NOT EXISTS entitlements (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(user_id, product_id)
      )
    `);

    // Create purchases table
    console.log('Creating purchases table...');
    await pool.query(`
      CREATE TABLE IF NOT EXISTS purchases (
        id SERIAL PRIMARY KEY,
        user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
        product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
        stripe_payment_intent_id VARCHAR(255),
        amount DECIMAL(10, 2),
        status VARCHAR(50),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create subscribers table
    console.log('Creating subscribers table...');
    await pool.query(`
      CREATE TABLE IF NOT EXISTS subscribers (
        id SERIAL PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create profiles table
    console.log('Creating profiles table...');
    await pool.query(`
      CREATE TABLE IF NOT EXISTS profiles (
        id SERIAL PRIMARY KEY,
        user_id INTEGER UNIQUE REFERENCES users(id) ON DELETE CASCADE,
        display_name VARCHAR(255),
        avatar_url TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create cms_objects table
    console.log('Creating cms_objects table...');
    await pool.query(`
      CREATE TABLE IF NOT EXISTS cms_objects (
        id BIGSERIAL PRIMARY KEY,
        slug TEXT NOT NULL UNIQUE,
        type TEXT NOT NULL,
        cluster_slug TEXT,
        pillar_slug TEXT,
        cloud_tags TEXT[] DEFAULT '{}'::text[],
        featured BOOLEAN NOT NULL DEFAULT FALSE,
        data JSONB NOT NULL DEFAULT '{}'::jsonb,
        word_count INTEGER,
        health INTEGER,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

    // Create tools table
    console.log('Creating tools table...');
    await pool.query(`
      CREATE TABLE IF NOT EXISTS tools (
        id BIGSERIAL PRIMARY KEY,
        slug TEXT NOT NULL UNIQUE,
        name TEXT NOT NULL,
        description TEXT,
        engine TEXT,
        cluster TEXT,
        segment TEXT,
        status TEXT NOT NULL DEFAULT 'draft',
        link_status TEXT NOT NULL DEFAULT 'Not Ready',
        is_indexed BOOLEAN NOT NULL DEFAULT FALSE,
        in_directory BOOLEAN NOT NULL DEFAULT FALSE,
        featured BOOLEAN NOT NULL DEFAULT FALSE,
        blueprint_id TEXT,
        dimensions JSONB,
        link_rules JSONB,
        category TEXT,
        tags TEXT[] DEFAULT '{}'::text[],
        icon TEXT,
        icon_bg TEXT,
        priority INTEGER NOT NULL DEFAULT 50,
        is_new BOOLEAN NOT NULL DEFAULT FALSE,
        is_trending BOOLEAN NOT NULL DEFAULT FALSE,
        is_mbb BOOLEAN NOT NULL DEFAULT FALSE,
        input_type TEXT,
        output_type TEXT,
        primary_keyword TEXT,
        secondary_keywords TEXT[] DEFAULT '{}'::text[],
        search_intent TEXT,
        pillar_slug TEXT,
        recommended_tools TEXT[] DEFAULT '{}'::text[],
        recommended_articles TEXT[] DEFAULT '{}'::text[],
        related_tools TEXT[] DEFAULT '{}'::text[],
        related_articles TEXT[] DEFAULT '{}'::text[],
        source TEXT,
        required_clouds TEXT[] DEFAULT '{}'::text[],
        required_tier TEXT NOT NULL DEFAULT 'free',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        deleted_at TIMESTAMPTZ
      )
    `);

    // Create global_urls table
    console.log('Creating global_urls table...');
    await pool.query(`
      CREATE TABLE IF NOT EXISTS global_urls (
        id BIGSERIAL PRIMARY KEY,
        url TEXT NOT NULL UNIQUE,
        type TEXT NOT NULL,
        title TEXT,
        cms_slug TEXT,
        is_indexed BOOLEAN NOT NULL DEFAULT FALSE,
        indexed_at TIMESTAMPTZ,
        canonical TEXT,
        notes TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

    console.log('\n✅ Database setup complete!');
    console.log('Core bootstrap tables created successfully.\n');

    // Verify tables
    const result = await pool.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public' 
      ORDER BY table_name
    `);

    console.log('Tables in database:');
    result.rows.forEach(row => console.log(`  - ${row.table_name}`));

  } catch (error) {
    console.error('❌ Error setting up database:', error);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

setupDatabase();
