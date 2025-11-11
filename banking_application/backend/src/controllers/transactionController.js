const transactionService = require("../services/transactionService");

class TransactionController {
  async createTransaction(req, res, next) {
    try {
      const result = await transactionService.createTransaction(req.body);
      res.status(201).json(result);
    } catch (err) {
      next(err);
    }
  }

  async getTransactionsByAccountId(req, res, next) {
    try {
      const transactions = await transactionService.getTransactionsByAccountId(
        req.params.accountId
      );
      res.json(transactions);
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new TransactionController();
