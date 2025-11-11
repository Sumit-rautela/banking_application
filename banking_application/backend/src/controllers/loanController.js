const loanService = require("../services/loanService");

class LoanController {
  async createLoan(req, res, next) {
    try {
      const result = await loanService.createLoan(req.body);
      res.status(201).json(result);
    } catch (err) {
      next(err);
    }
  }

  async getAllLoans(req, res, next) {
    try {
      const loans = await loanService.getAllLoans();
      res.json(loans);
    } catch (err) {
      next(err);
    }
  }

  async getLoansByUser(req, res, next) {
    try {
      const loans = await loanService.getLoansByUser(req.params.userId);
      res.json(loans);
    } catch (err) {
      next(err);
    }
  }

  async approveLoan(req, res, next) {
    try {
      const result = await loanService.updateLoanStatus(req.params.loanId, "approved");
      res.json(result);
    } catch (err) {
      next(err);
    }
  }

  async rejectLoan(req, res, next) {
    try {
      const result = await loanService.updateLoanStatus(req.params.loanId, "rejected");
      res.json(result);
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new LoanController();
