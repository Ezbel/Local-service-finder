import express from "express";
import {
  registerUser,
  login,
  changePassword,
  logout
} from "../controllers/authController.js";
import { authenticate, protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Admin login
router.post("/admin/login", login);

// User register
router.post("/user/register", registerUser);

// User login
router.post("/user/login", login);

// Provider login
router.post("/provider/login", login);

// Change password (alias for provider change-password)
// Use `protect` so clients that send Authorization: Bearer <token> are supported
router.post("/change-password", protect, changePassword);

// Logout (all roles)
router.post("/logout", logout);

export default router;
