import User from "../models/User.js";
import { devLogger, errorLogger, infoLogger } from "../utils/logger/index.js";
import { internalServer, successResponse } from "../utils/response/index.js";

export const getProfile = async (req, res) => {
  try {
    infoLogger(
      "UserController",
      "getProfile",
      req.user,
      "Fetching user profile"
    );
    const user = await User.findById(req.user.id).select("-password");
    devLogger(
      "UserController",
      "getProfile",
      user,
      "User profile fetched successfully"
    );
    return successResponse(res, "User profile fetched successfully", user);
  } catch (error) {
    errorLogger(
      "UserController",
      "getProfile",
      error,
      "Error fetching user profile"
    );
    return internalServer(res, "Error fetching user profile", {
      error: error.message,
    });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    infoLogger("UserController", "getAllUsers", req.user, "Fetching all users");
    const users = await User.find().select("-password");
    devLogger(
      "UserController",
      "getAllUsers",
      users,
      "All users fetched successfully"
    );
    return successResponse(res, "All users fetched successfully", users);
  } catch (error) {
    return internalServer(res, "Error fetching users", {
      error: error.message,
    });
  }
};

export const updateRole = async (req, res) => {
  try {
    infoLogger("UserController", "updateRole", req.body, "Updating user role");
    const { userId, newRole } = req.body;
    await User.findByIdAndUpdate({ _id: userId }, { role: newRole });

    return successResponse(res, "User role updated successfully");
  } catch (error) {
    return internalServer(res, "Error in updating role", {
      error: error.message,
    });
  }
};
