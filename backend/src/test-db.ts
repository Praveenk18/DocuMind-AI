
import { db } from "./config/database";

async function testDatabase() {
  try {
    const connection = await db.getConnection();

    console.log("MySQL connected successfully!");

    const [rows] = await connection.query(
      "SELECT DATABASE() AS databaseName, VERSION() AS mysqlVersion"
    );

    console.log("Database details:", rows);

    connection.release();
  } catch (error) {
    console.error("MySQL connection failed:", error);
  } finally {
    await db.end();
  }
}

testDatabase();
