const { v4: uuidv4 } = require("uuid");
const pool = require("../config/database");

class TransactionService {
  async createTransaction(transactionData) {
    const { type, fromAccountId, toAccountId, amount, description } =
      transactionData;

    const conn = await pool.getConnection();

    try {
      await conn.beginTransaction();

      let fromId = fromAccountId;
      let toId = toAccountId;

      if (fromAccountId) {
        fromId = await this.getAccountIdByNumber(conn, fromAccountId);
      }
      if (toAccountId) {
        toId = await this.getAccountIdByNumber(conn, toAccountId);
      }

      const transactionId = uuidv4();

      switch (type) {
        case "deposit":
          await this.processDeposit(conn, toId, amount, transactionId, description);
          break;
        case "withdrawal":
          await this.processWithdrawal(conn, fromId, amount, transactionId, description);
          break;
        case "transfer":
          await this.processTransfer(conn, fromId, toId, amount, transactionId, description);
          break;
        default:
          throw { statusCode: 400, message: "Invalid transaction type" };
      }

      await conn.commit();
      return { message: `${type} successful`, transactionId };
    } catch (err) {
      await conn.rollback();
      throw err;
    } finally {
      conn.release();
    }
  }

  async getAccountIdByNumber(conn, accountNumber) {
    const [rows] = await conn.query(
      "SELECT accountId FROM accounts WHERE accountNumber = ?",
      [accountNumber]
    );

    if (!rows.length) {
      throw {
        statusCode: 404,
        message: `Account number ${accountNumber} not found`,
      };
    }

    return rows[0].accountId;
  }

  async getAccountForUpdate(conn, accountId) {
    const [rows] = await conn.query(
      "SELECT accountId, balance FROM accounts WHERE accountId = ? FOR UPDATE",
      [accountId]
    );

    if (!rows.length) {
      throw { statusCode: 404, message: `Account ${accountId} not found` };
    }

    return rows[0];
  }

  async processDeposit(conn, toId, amount, transactionId, description) {
    if (!toId) {
      throw { statusCode: 400, message: "To Account ID required for deposit" };
    }

    await this.getAccountForUpdate(conn, toId);

    // Update balance
    const [result] = await conn.query(
      "UPDATE accounts SET balance = balance + ?, updatedAt = CURRENT_TIMESTAMP WHERE accountId = ?",
      [amount, toId]
    );

    console.log(`✅ Deposit: Added ${amount} to account ${toId}`);

    await conn.query(
      `INSERT INTO transactions (transactionId, type, fromAccountId, toAccountId, amount, description)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [transactionId, "deposit", null, toId, amount, description || ""]
    );
  }

  async processWithdrawal(conn, fromId, amount, transactionId, description) {
    if (!fromId) {
      throw {
        statusCode: 400,
        message: "From Account ID required for withdrawal",
      };
    }

    const fromAcc = await this.getAccountForUpdate(conn, fromId);

    if (fromAcc.balance < amount) {
      throw { statusCode: 400, message: "Insufficient balance for withdrawal" };
    }

    // Update balance
    const [result] = await conn.query(
      "UPDATE accounts SET balance = balance - ?, updatedAt = CURRENT_TIMESTAMP WHERE accountId = ?",
      [amount, fromId]
    );

    console.log(`✅ Withdrawal: Deducted ${amount} from account ${fromId}`);

    await conn.query(
      `INSERT INTO transactions (transactionId, type, fromAccountId, toAccountId, amount, description)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [transactionId, "withdrawal", fromId, null, amount, description || ""]
    );
  }

  async processTransfer(conn, fromId, toId, amount, transactionId, description) {
    if (!fromId || !toId) {
      throw {
        statusCode: 400,
        message: "Both From and To Account IDs required for transfer",
      };
    }

    if (fromId === toId) {
      throw {
        statusCode: 400,
        message: "Cannot transfer to the same account",
      };
    }

    const fromAcc = await this.getAccountForUpdate(conn, fromId);
    await this.getAccountForUpdate(conn, toId);

    if (fromAcc.balance < amount) {
      throw { statusCode: 400, message: "Insufficient balance for transfer" };
    }

    // Deduct from sender
    await conn.query(
      "UPDATE accounts SET balance = balance - ?, updatedAt = CURRENT_TIMESTAMP WHERE accountId = ?",
      [amount, fromId]
    );

    console.log(`✅ Transfer: Deducted ${amount} from account ${fromId}`);

    // Add to receiver
    await conn.query(
      "UPDATE accounts SET balance = balance + ?, updatedAt = CURRENT_TIMESTAMP WHERE accountId = ?",
      [amount, toId]
    );

    console.log(`✅ Transfer: Added ${amount} to account ${toId}`);

    await conn.query(
      `INSERT INTO transactions (transactionId, type, fromAccountId, toAccountId, amount, description)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [transactionId, "transfer", fromId, toId, amount, description || ""]
    );
  }

  async getTransactionsByAccountId(accountId) {
    const q = `
      SELECT t.transactionId, t.type, t.amount, t.description, t.createdAt,
             sender.accountNumber AS fromAccountNumber,
             receiver.accountNumber AS toAccountNumber
      FROM transactions t
      LEFT JOIN accounts sender ON t.fromAccountId = sender.accountId
      LEFT JOIN accounts receiver ON t.toAccountId = receiver.accountId
      WHERE t.fromAccountId = ? OR t.toAccountId = ?
      ORDER BY t.createdAt DESC
    `;

    const [rows] = await pool.query(q, [accountId, accountId]);
    return rows;
  }
}

module.exports = new TransactionService();
