
import type { NextFunction, Request, Response } from "express";
import multer from "multer";

const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
  },

  fileFilter: (_req, file, callback) => {
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.mimetype)) {
      return callback(
        new Error("Only JPG, PNG, and WebP images are allowed"),
      );
    }

    callback(null, true);
  },
});

export const uploadAvatar = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  upload.single("avatar")(req, res, (error) => {
    if (error instanceof multer.MulterError) {
      if (error.code === "LIMIT_FILE_SIZE") {
        return res.status(413).json({
          message: "Image size must not exceed 5 MB",
        });
      }

      return res.status(400).json({
        message: "Invalid image upload",
      });
    }

    if (error) {
      return res.status(400).json({
        message: error.message || "Could not upload image",
      });
    }

    next();
  });
};
