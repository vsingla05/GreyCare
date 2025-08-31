import express from "express";
import Authentication from "../middlewares/Authentication.js";
import Logout from "../controllers/auth/Logout.js";
import Login from "../controllers/auth/Login.js";
import Signup from "../controllers/auth/Signup.js";

const router = express.Router()

router.post('/logout', Authentication, Logout)
router.post('/login', Login)
router.post('/signup', Signup)

export default router