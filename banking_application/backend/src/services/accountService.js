const { v4: uuidv4 } = require("uuid");
const pool = require("../config/database");

class AccountService {
  async createAccount(accountData) {
    const { userId, accountType, balance } = accountData;

    const accountId = uuidv4();
    const accountNumber = Math.floor(1000000000 + Math.random() * 9000000000);
    const accountBalance = balance || 0;

    const query = `
      INSERT INTO accounts (accountId, userId, accountNumber, accountType, balance)
      VALUES (?, ?, ?, ?, ?)
    `;

    const [result] = await pool.query(query, [
      accountId,
      userId,
      accountNumber,
      accountType,
      accountBalance,
    ]);

    return {
      message: "Account created successfully",
      accountId,
      accountNumber,
    };
  }
}

module.exports = new AccountService();
