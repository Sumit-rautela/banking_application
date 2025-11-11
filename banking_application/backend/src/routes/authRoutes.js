const express = require("express");
const { body } = require("express-validator");
const authController = require("../controllers/authController");
const validate = require("../middleware/validator");

const router = express.Router();

router.post(
  "/login",
  [
    body("username").isEmail().withMessage("Valid email required"),
    body("password").notEmpty().withMessage("Password required"),
    validate,
  ],
  authController.login
);

module.exports = router;
