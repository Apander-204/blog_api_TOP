const { Client } = require("pg");
require('dotenv').config();

const schema = process.env.SCHEMA_NAME;

const SQL = `
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  username VARCHAR ( 255 ),
  password VARCHAR ( 255 )
);

CREATE TABLE IF NOT EXISTS posts (
  title VARCHAR ( 255 ),
  message VARCHAR ( 255 ),
  active BOOLEAN,
  userid INTEGER,
  bgc VARCHAR ( 255 )
);
`

async function createTables() {
  console.log("seeding...");
  const client = new Client({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: parseInt(process.env.DB_PORT)
  });
  await client.connect();
  await client.query(`CREATE SCHEMA IF NOT EXISTS ${schema};`);
  await client.query(`SET search_path TO ${schema};`);
  await client.query(SQL);
  await client.end();
  console.log("done");
}

createTables();