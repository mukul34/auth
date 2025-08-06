import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { devLogger, errorLogger, infoLogger } from "../utils/logger/index.js";
import {
  badRequest,
  internalServer,
  successResponse,
} from "../utils/response/index.js";

const generateToken = (user) =>
  jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

export const register = async (req, res) => {
  infoLogger("AuthController", "register", req.body, "Registering user");
  try {
    const { name, email, password, role } = req.body;
    const user = await User.create({ name, email, password, role });
    devLogger("AuthController", "register", user, "User created successfully");
    return successResponse(res, "User registered successfully");
  } catch (err) {
    errorLogger("AuthController", "register", err, "Error registering user");
    return internalServer(res, "Error registering user");
  }
};

export const login = async (req, res) => {
  infoLogger("AuthController", "login", req.body, "Logging in user");
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    devLogger("AuthController", "login", user, "User found");
    if (!user || !(await bcrypt.compare(password, user.password)))
      return badRequest(res, "Invalid email or password");

    const token = generateToken(user);
    return successResponse(res, "Login successful", { token });
  } catch (err) {
    errorLogger("AuthController", "login", err, "Error logging in user");
    return internalServer(res, "Error logging in user");
  }
};
