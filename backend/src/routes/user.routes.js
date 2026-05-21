import { Router } from "express"
import {
    loginUser,
    logoutUser,
    refreshAccessToken,
    registerUser,
    getCurrentUser
} from "../controllers/user.controller.js"

import { upload } from "../middleware/multer.middleware.js"
import { verifyJWT } from "../middleware/auth.middleware.js"

const router = Router()


router.post("/register",
    //middlewares 
    upload.fields([
        { name: "avatar", maxCount: 1 },
        { name: "coverImage", maxCount: 1 }
    ]),
    registerUser)


router.route("/login").post(loginUser)


//secured routes token verfication 
router.route("/logout").post(verifyJWT, logoutUser)
router.route("/current-user").get(verifyJWT, getCurrentUser)
router.route("/refresh-token").post(refreshAccessToken)


export default router