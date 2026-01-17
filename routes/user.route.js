import { Router } from "express";
import { userRegistratrion } from "../controller/user.controller.js";

const router = Router();

// User Registration Route
router.post("/register", userRegistratrion);

export default router;
