import { forbidden } from "../utils/response/index.js";

const roleMiddleware = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) return forbidden(res, "Forbidden");

    next();
  };
};

export default roleMiddleware;
