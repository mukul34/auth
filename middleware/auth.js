import jwt from "jsonwebtoken";
import { badRequest, unAuthorised } from "../utils/response/index.js";

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return badRequest(res, "Missing token");

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    return unAuthorised(res, "Invalid token");
  }
};

export default authMiddleware;
