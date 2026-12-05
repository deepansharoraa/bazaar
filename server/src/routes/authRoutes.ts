import express from "express";
import { loginUser, registerUser, getProfile } from "../controllers/authController";
import { authenticateUser } from "../middleware/authMiddleware";
import { validate } from "../middleware/validate";
import { registerSchema, loginSchema } from "../validation/authValidation";

const router = express.Router();

router.post("/register", validate(registerSchema), registerUser);
router.post("/login", validate(loginSchema) ,loginUser);
router.get("/profile", authenticateUser, getProfile);

export default router;