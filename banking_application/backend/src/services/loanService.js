const { v4: uuidv4 } = require("uuid");
const pool = require("../config/database");

class LoanService {
  async createLoan(loanData) {
    const { userId, amount, purpose, tenure } = loanData;

    const loanId = uuidv4();

    const query = `
      INSERT INTO loans (loanId, userId, amount, purpose, tenure, status)
      VALUES (?, ?, ?, ?, ?, 'pending')
    `;

    await pool.query(query, [loanId, userId, amount, purpose, tenure]);

    return { message: "Loan application submitted successfully", loanId };
  }

  async getAllLoans() {
    const query = `
      SELECT l.*, u.name as userName, u.email
      FROM loans l
      JOIN users u ON l.userId = u.userId
      ORDER BY l.createdAt DESC
    `;

    const [loans] = await pool.query(query);
    return loans;
  }

  async getLoansByUser(userId) {
    const query = `
      SELECT * FROM loans
      WHERE userId = ?
      ORDER BY createdAt DESC
    `;

    const [loans] = await pool.query(query, [userId]);
    return loans;
  }

  async updateLoanStatus(loanId, status) {
    const conn = await pool.getConnection();
    
    try {
      await conn.beginTransaction();

      // Get loan details
      const [loans] = await conn.query(
        "SELECT * FROM loans WHERE loanId = ?",
        [loanId]
      );

      if (!loans.length) {
        throw { statusCode: 404, message: "Loan not found" };
      }

      const loan = loans[0];

      // Update loan status
      await conn.query(
        "UPDATE loans SET status = ?, updatedAt = CURRENT_TIMESTAMP WHERE loanId = ?",
        [status, loanId]
      );

      // If approved, credit the amount to user's account
      if (status === "approved") {
        // Get user's account
        const [accounts] = await conn.query(
          "SELECT accountId FROM accounts WHERE userId = ? LIMIT 1",
          [loan.userId]
        );

        if (accounts.length) {
          const accountId = accounts[0].accountId;

          // Credit loan amount to account
          await conn.query(
            "UPDATE accounts SET balance = balance + ? WHERE accountId = ?",
            [loan.amount, accountId]
          );

          // Record transaction
          const transactionId = uuidv4();
          
          await conn.query(
            `INSERT INTO transactions (transactionId, type, fromAccountId, toAccountId, amount, description)
             VALUES (?, 'deposit', NULL, ?, ?, ?)`,
            [transactionId, accountId, loan.amount, `Loan approved - ${loan.purpose}`]
          );

          console.log(`✅ Loan approved: Credited ${loan.amount} to account ${accountId}`);
        }
      }

      await conn.commit();
      return { message: `Loan ${status} successfully` };
    } catch (err) {
      await conn.rollback();
      throw err;
    } finally {
      conn.release();
    }
  }
}

module.exports = new LoanService();
