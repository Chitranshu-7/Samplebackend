import { Router } from "express";
import { GetSingleUserDetails, UserLogin, UserRegistration } from "../controller/user.controller.js";
import { SingleUserDetails, UserLogout } from "../controller/protectData.js";
import { Authentication } from "../middleware/authentication.js";


const router = Router();

// User Registration Route
router.post("/register", UserRegistration);
router.post("/getSingleUserDetails",GetSingleUserDetails)
router.post("/UserLogin",UserLogin);
router.get("/sim",Authentication,SingleUserDetails)



// auth routes
router.get("/UserLogout",UserLogout);

export default router;
