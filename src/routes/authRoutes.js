const express = require("express");
const { body } = require("express-validator");
const { signup, login } = require("../controllers/authController");
const validate = require("../middlewares/validate");

const router = express.Router();

router.post(
  "/signup",
  [
    body("firstName")
      .trim()
      .notEmpty()
      .withMessage("First name is required")
      .isLength({ max: 50 })
      .withMessage("First name cannot exceed 50 characters"),
    body("lastName")
      .trim()
      .notEmpty()
      .withMessage("Last name is required")
      .isLength({ max: 50 })
      .withMessage("Last name cannot exceed 50 characters"),
    body("email")
      .trim()
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Please provide a valid email"),
    body("phone")
      .optional({ values: "falsy" })
      .trim()
      .isLength({ max: 20 })
      .withMessage("Phone cannot exceed 20 characters"),
    body("address")
      .optional({ values: "falsy" })
      .trim()
      .isLength({ max: 255 })
      .withMessage("Address cannot exceed 255 characters"),
    body("country")
      .optional({ values: "falsy" })
      .trim()
      .isLength({ max: 100 })
      .withMessage("Country cannot exceed 100 characters"),
    body("password")
      .notEmpty()
      .withMessage("Password is required")
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
  ],
  validate,
  signup
);

router.post(
  "/login",
  [
    body("email")
      .trim()
      .notEmpty()
      .withMessage("Email is required")
      .isEmail()
      .withMessage("Please provide a valid email"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  validate,
  login
);

module.exports = router;
