
const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser
} = require("../controllers/authController");

const {
  validateRegister,
  validateLogin,
  checkValidation
} = require("../validators/authValidator");

// REGISTER
router.post(
  "/register",
  validateRegister,
  checkValidation,
  registerUser
);

// LOGIN
router.post(
  "/login",
  validateLogin,
  checkValidation,
  loginUser
);

module.exports = router;
