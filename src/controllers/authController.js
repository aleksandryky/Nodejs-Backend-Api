const jwt = require("jsonwebtoken");
const User = require("../models/User");
const config = require("../config");
const ApiResponse = require("../utils/apiResponse");

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn,
  });
};

const signup = async (req, res) => {
  try {
    const { firstName, lastName, email, phone, address, country, password } = req.body;

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return ApiResponse.error(res, "Email already registered", 409);
    }

    const user = await User.create({
      firstName,
      lastName,
      email,
      phone,
      address,
      country,
      password,
    });

    const token = generateToken(user.id);

    return ApiResponse.success(
      res,
      { user: user.toSafeJSON(), token },
      "Account created successfully",
      201
    );
  } catch (error) {
    return ApiResponse.error(res, error.message);
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.scope("withPassword").findOne({ where: { email } });
    if (!user) {
      return ApiResponse.error(res, "Invalid email or password", 401);
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return ApiResponse.error(res, "Invalid email or password", 401);
    }

    const token = generateToken(user.id);

    return ApiResponse.success(
      res,
      { user: user.toSafeJSON(), token },
      "Login successful"
    );
  } catch (error) {
    return ApiResponse.error(res, error.message);
  }
};

module.exports = { signup, login };
