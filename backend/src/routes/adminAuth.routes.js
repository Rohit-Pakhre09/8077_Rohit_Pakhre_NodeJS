import express from "express";
import { verifyJWT } from "../middleware/verifyJWT.middleware.js"
import { loginAdmin, logout, registerAdmin } from "../controllers/adminAuth.controller.js";

const router = express.Router();

router.post("/register", registerAdmin);
router.post("/login", loginAdmin);
router.post("/logout", verifyJWT, logout);

export default router;