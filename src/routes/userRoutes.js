const express = require("express");
const { body } = require("express-validator");
const { getProfile, updateProfile, deleteProfile } = require("../controllers/userController");
const { protect } = require("../middlewares/auth");
const validate = require("../middlewares/validate");

const router = express.Router();

router.use(protect);

router.get("/profile", getProfile);

router.put(
  "/profile",
  [
    body("firstName")
      .optional()
      .trim()
      .notEmpty()
      .withMessage("First name cannot be empty")
      .isLength({ max: 50 })
      .withMessage("First name cannot exceed 50 characters"),
    body("lastName")
      .optional()
      .trim()
      .notEmpty()
      .withMessage("Last name cannot be empty")
      .isLength({ max: 50 })
      .withMessage("Last name cannot exceed 50 characters"),
    body("email")
      .optional()
      .trim()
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
  ],
  validate,
  updateProfile
);

router.delete("/profile", deleteProfile);

module.exports = router;
