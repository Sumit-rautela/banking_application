const { v4: uuidv4 } = require("uuid");
const bcrypt = require("bcrypt");
const pool = require("../config/database");

class UserService {
  async createUser(userData) {
    const { name, email, password, role, address, phone } = userData;

    const userId = uuidv4();
    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = `INSERT INTO users (userId, name, email, password, role, address, phone)
                 VALUES (?, ?, ?, ?, ?, ?, ?)`;

    try {
      const [result] = await pool.query(sql, [
        userId,
        name,
        email,
        hashedPassword,
        role,
        address,
        phone,
      ]);

      return { userId, name };
    } catch (err) {
      if (err.code === "ER_DUP_ENTRY") {
        throw { statusCode: 409, message: "Email or phone already exists" };
      }
      throw err;
    }
  }

  async getAllUsers() {
    const query = `
      SELECT DISTINCT u.userId, u.name, u.email, u.role, u.phone, u.address, u.status, u.createdAt,
             a.accountId, a.accountNumber, a.accountType, a.balance
      FROM users u
      LEFT JOIN accounts a ON u.userId = a.userId
      ORDER BY u.createdAt DESC
    `;
    const [users] = await pool.query(query);

    console.log(`📊 Fetched ${users.length} user rows`);
    users.forEach(u => {
      console.log(`  - ${u.name}: accountId=${u.accountId}`);
    });

    return users;
  }

  async getUserById(userId) {
    const q = `
      SELECT u.userId, u.name, u.email, u.phone, u.address, u.role, u.status,
             u.createdAt, u.updateAt,
             a.accountId, a.accountNumber, a.accountType, a.balance
      FROM users u
      LEFT JOIN accounts a ON u.userId = a.userId
      WHERE u.userId = ?
    `;

    const [result] = await pool.query(q, [userId]);

    if (!result.length) {
      throw { statusCode: 404, message: "User not found" };
    }

    return result[0];
  }

  async toggleUserStatus(userId) {
    const q = `
      UPDATE users
      SET status = CASE WHEN status = 'active' THEN 'inactive' ELSE 'active' END
      WHERE userId = ?
    `;

    const [result] = await pool.query(q, [userId]);

    if (result.affectedRows === 0) {
      throw { statusCode: 404, message: "User not found" };
    }

    return { message: "User status updated successfully" };
  }

  async getUserByEmail(email) {
    const query = "SELECT * FROM users WHERE email = ?";
    const [users] = await pool.query(query, [email]);
    return users[0];
  }
}

module.exports = new UserService();
