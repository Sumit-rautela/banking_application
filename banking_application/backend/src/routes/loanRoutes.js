const express = require("express");
const { body } = require("express-validator");
const loanController = require("../controllers/loanController");
const validate = require("../middleware/validator");
const { authenticate, authorize } = require("../middleware/auth");

const router = express.Router();

router.post(
  "/",
  authenticate,
  [
    body("userId").isUUID().withMessage("Valid userId required"),
    body("amount").isFloat({ min: 1000 }).withMessage("Minimum loan amount is ₹1000"),
    body("purpose").notEmpty().withMessage("Loan purpose required"),
    body("tenure").isInt({ min: 12, max: 360 }).withMessage("Tenure must be between 12-360 months"),
    validate,
  ],
  loanController.createLoan
);

router.get("/", authenticate, authorize("admin"), loanController.getAllLoans);
router.get("/user/:userId", authenticate, loanController.getLoansByUser);
router.patch("/:loanId/approve", authenticate, authorize("admin"), loanController.approveLoan);
router.patch("/:loanId/reject", authenticate, authorize("admin"), loanController.rejectLoan);

module.exports = router;
