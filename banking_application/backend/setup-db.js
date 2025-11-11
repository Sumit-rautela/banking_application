const mysql = require("mysql2/promise");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

async function setupDatabase() {
  try {
    // Connect without database
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
    });

    console.log("📦 Creating database...");
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
    await connection.query(`USE ${process.env.DB_NAME}`);

    console.log("📄 Reading schema.sql...");
    const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");

    // Split by semicolon and execute each statement
    const statements = schema
      .split(";")
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    console.log("🔨 Creating tables...");
    for (const statement of statements) {
      await connection.query(statement);
    }

    console.log("✅ Database setup complete!");
    console.log("Tables created:");
    const [tables] = await connection.query("SHOW TABLES");
    tables.forEach((table) => console.log(`  - ${Object.values(table)[0]}`));

    await connection.end();
  } catch (err) {
    console.error("❌ Setup failed:", err.message);
    process.exit(1);
  }
}

setupDatabase();
