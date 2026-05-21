import { Router } from "express"
import {
  getAllVideos,
  getVideoById,
  publishVideo,
  deleteVideo,
  addComment
} from "../controllers/video.controller.js"
import { verifyJWT } from "../middleware/auth.middleware.js"
import { upload } from "../middleware/multer.middleware.js"

const router = Router()

// Public endpoints
router.route("/").get(getAllVideos)
router.route("/:videoId").get(getVideoById)

// Authenticated upload/delete endpoints
router.route("/").post(
  verifyJWT,
  upload.fields([
    { name: "videoFile", maxCount: 1 },
    { name: "thumbnail", maxCount: 1 }
  ]),
  publishVideo
)

router.route("/:videoId").delete(verifyJWT, deleteVideo)
router.route("/:videoId/comments").post(verifyJWT, addComment)

export default router
