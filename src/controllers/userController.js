const User = require("../models/User");
const ApiResponse = require("../utils/apiResponse");

const getProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id);
    if (!user) {
      return ApiResponse.error(res, "User not found", 404);
    }
    return ApiResponse.success(res, { user }, "Profile fetched successfully");
  } catch (error) {
    return ApiResponse.error(res, error.message);
  }
};

const updateProfile = async (req, res) => {
  try {
    const allowedFields = ["firstName", "lastName", "email", "phone", "address", "country"];
    const updates = {};
    Object.keys(req.body).forEach((key) => {
      if (allowedFields.includes(key)) {
        updates[key] = req.body[key];
      }
    });

    const user = await User.findByPk(req.user.id);
    if (!user) {
      return ApiResponse.error(res, "User not found", 404);
    }

    await user.update(updates);

    return ApiResponse.success(res, { user }, "Profile updated successfully");
  } catch (error) {
    if (error.name === "SequelizeUniqueConstraintError") {
      return ApiResponse.error(res, "Email already in use", 409);
    }
    return ApiResponse.error(res, error.message);
  }
};

const deleteProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id);
    if (!user) {
      return ApiResponse.error(res, "User not found", 404);
    }

    await user.destroy();

    return ApiResponse.success(res, null, "Profile deleted successfully", 200);
  } catch (error) {
    return ApiResponse.error(res, error.message);
  }
};

module.exports = { getProfile, updateProfile, deleteProfile };
