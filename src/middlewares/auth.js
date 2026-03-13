const jwt = require("jsonwebtoken");
const User = require("../models/User");
const config = require("../config");
const ApiResponse = require("../utils/apiResponse");

const protect = async (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
      return ApiResponse.error(res, "Not authorized, no token provided", 401);
    }

    const decoded = jwt.verify(token, config.jwtSecret);
    const user = await User.findByPk(decoded.id);

    if (!user) {
      return ApiResponse.error(res, "User belonging to this token no longer exists", 401);
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError") {
      return ApiResponse.error(res, "Invalid token", 401);
    }
    if (error.name === "TokenExpiredError") {
      return ApiResponse.error(res, "Token has expired", 401);
    }
    return ApiResponse.error(res, "Not authorized", 401);
  }
};

module.exports = { protect };
