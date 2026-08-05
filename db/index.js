require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL || 'postgresql://board_dt7c_user:RW1ofmrubgvZqsBgVsVPXEHHjUl5qwuM@dpg-d9p95jm417fc73ddgteg-a.oregon-postgres.render.com/board_dt7c',
});

module.exports = { pool };
