import { Client } from "pg";
import dotenv from "dotenv";

dotenv.config();

const port = process.env.PG_PORT as number | undefined;

/**
 * This module attempts to establish a connection to the PostgreSQL database.
 *
 * Environment variables used:
 * - `PG_HOST`: The hostname or IP of the PostgreSQL server.
 * - `PG_USER`: The username to authenticate with PostgreSQL.
 * - `PG_PASSWORD`: The password to authenticate with PostgreSQL.
 * - `PG_DATABASE`: The name of the database to connect to.
 * - `PG_PORT`: The port number on which PostgreSQL is running.
 *
 * @returns {Client} - A connected PostgreSQL client instance.
 */
const connection = new Client({
  host: process.env.PG_HOST,
  // host: 'localhost',
  user: process.env.PG_USER,
  password: process.env.PG_PASSWORD,
  database: process.env.PG_DATABASE,
  port: port
});

connection.connect((err: Error | null) => {
  if (err) {
    console.log(`host: ${process.env.PG_HOST},
    user: ${process.env.PG_USER},
    password: ${process.env.PG_PASSWORD},
    database: ${process.env.PG_DATABASE},
    port: ${process.env.PG_PORT}`);
    console.error('Error connecting to PostgreSQL database:', err);
    return false;
  }
  console.log('Connected to PostgreSQL database.');
  return true;
});

export default connection;