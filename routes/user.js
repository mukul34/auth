import express from "express";
import { getProfile, getAllUsers, updateRole } from "../controllers/user.js";
import auth from "../middleware/auth.js";
import role from "../middleware/role.js";

const router = express.Router();

router.get("/profile", auth, getProfile);
router.get("/admin/users", auth, role(["Admin"]), getAllUsers);

router.post("/admin/update", auth, role(["Admin"]), updateRole);

export default router;
