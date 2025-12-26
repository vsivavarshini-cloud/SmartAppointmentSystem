import pg from 'pg';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const { Pool } = pg;

// Add these lines to fix the path
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../.env') }); 

console.log("Checking Database URL:", process.env.DATABASE_URL ? "Found" : "Not Found");

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

pool.connect()
  .then(() => console.log('Database connected successfully to Neon'))
  .catch(err => console.error('Database connection error:', err));

export default pool;