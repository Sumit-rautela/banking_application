const express = require("express");
const { body } = require("express-validator");
const accountController = require("../controllers/accountController");
const validate = require("../middleware/validator");
const { authenticate } = require("../middleware/auth");

const router = express.Router();

router.post(
  "/",
  authenticate,
  [
    body("userId").isUUID().withMessage("Valid userId required"),
    body("accountType")
      .isIn(["saving", "current"])
      .withMessage("Invalid account type"),
    body("balance")
      .optional()
      .isFloat({ min: 0 })
      .withMessage("Balance must be positive"),
    validate,
  ],
  accountController.createAccount
);

module.exports = router;
