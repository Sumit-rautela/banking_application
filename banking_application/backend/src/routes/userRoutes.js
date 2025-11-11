const express = require("express");
const { body } = require("express-validator");
const userController = require("../controllers/userController");
const validate = require("../middleware/validator");
const { authenticate, authorize } = require("../middleware/auth");

const router = express.Router();

// Admin-only route for creating users
router.post(
  "/",
  authenticate,
  authorize("admin"),
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email required"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
    body("role").isIn(["admin", "user"]).withMessage("Invalid role"),
    body("phone")
      .matches(/^\d{10,15}$/)
      .withMessage("Valid phone number required"),
    body("address").optional().isString(),
    validate,
  ],
  userController.createUser
);

// Public route - no auth required for user registration
router.post(
  "/",
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email required"),
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
    body("role").isIn(["admin", "user"]).withMessage("Invalid role"),
    body("phone")
      .matches(/^\d{10,15}$/)
      .withMessage("Valid phone number required"),
    body("address").optional().isString(),
    validate,
  ],
  userController.createUser
);

// Protected routes
router.get("/", authenticate, userController.getAllUsers);
router.get("/:id", authenticate, userController.getUserById);
router.patch("/:id/status", authenticate, authorize("admin"), userController.toggleUserStatus);

module.exports = router;
