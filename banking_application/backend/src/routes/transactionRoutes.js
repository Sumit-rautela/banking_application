const express = require("express");
const { body } = require("express-validator");
const transactionController = require("../controllers/transactionController");
const validate = require("../middleware/validator");
const { authenticate } = require("../middleware/auth");

const router = express.Router();

router.post(
  "/",
  authenticate,
  [
    body("type")
      .isIn(["deposit", "withdrawal", "transfer"])
      .withMessage("Invalid transaction type"),
    body("amount")
      .isFloat({ min: 0.01 })
      .withMessage("Amount must be positive"),
    body("description").optional().isString(),
    validate,
  ],
  transactionController.createTransaction
);

router.get("/:accountId", authenticate, transactionController.getTransactionsByAccountId);

module.exports = router;
