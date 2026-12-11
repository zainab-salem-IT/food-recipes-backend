import { Router } from "express";
import { uploadAvatar } from "../middleware/avatar-upload.middleware.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { getMyFavorites,
  getMyProfile,
  updateMyProfile,
  uploadMyAvatar,
  deleteMyAvatar, } from "../controllers/user.controller.js";

const router = Router();

router.get("/me/favorites", requireAuth, getMyFavorites);
router.get("/me", requireAuth, getMyProfile);
router.patch("/me", requireAuth, updateMyProfile);
router.post("/me/avatar", requireAuth, uploadAvatar, uploadMyAvatar);
router.delete("/me/avatar", requireAuth, deleteMyAvatar);
router.get("/me/favorites", requireAuth, getMyFavorites);

export default router;