
import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.js";
import { supabase } from "../lib/supabase.js";

const avatarBucket = "avatard";

const userSelect = {
  id: true,
  name: true,
  email: true,
  avatarUrl: true,
  createdAt: true,
  updatedAt: true,
} as const;

// GET /api/users/me
export const getMyProfile = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: userSelect,
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.json({ user });
  } catch (error) {
    console.error("Get my profile error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

// PATCH /api/users/me
export const updateMyProfile = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;
    const name =
      typeof req.body.name === "string" ? req.body.name.trim() : "";

    if (!userId) {
      return res.status(401).json({ message: "Authentication required" });
    }

    if (name.length < 2 || name.length > 50) {
      return res.status(400).json({
        message: "Name must be between 2 and 50 characters",
      });
    }

    const user = await prisma.user.update({
      where: { id: userId },
      data: { name },
      select: userSelect,
    });

    return res.json({ message: "Profile updated successfully", user });
  } catch (error) {
    console.error("Update profile error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

// POST /api/users/me/avatar
export const uploadMyAvatar = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Authentication required" });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "Please select a valid image (JPG, PNG, or WebP)",
      });
    }

    const existingUser = await prisma.user.findUnique({
      where: { id: userId },
      select: { avatarPath: true },
    });

    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const fileExtension = req.file.mimetype.split("/")[1];
    const filePath = `${userId}/${Date.now()}.${fileExtension}`;

    const { error: uploadError } = await supabase.storage
      .from(avatarBucket)
      .upload(filePath, req.file.buffer, {
        contentType: req.file.mimetype,
        upsert: false,
      });

 if (uploadError) {
  console.error("Supabase avatar upload error:", {
    message: uploadError.message,
    name: uploadError.name,
  });

  return res.status(500).json({
    message: "Could not upload avatar",
    error: uploadError.message,
  });
}

    const { data: publicUrlData } = supabase.storage
      .from(avatarBucket)
      .getPublicUrl(filePath);

    try {
      const user = await prisma.user.update({
        where: { id: userId },
        data: {
          avatarUrl: publicUrlData.publicUrl,
          avatarPath: filePath,
        },
        select: userSelect,
      });

      // Delete the previous image only after the database update succeeds.
      if (existingUser.avatarPath) {
        const { error: deleteError } = await supabase.storage
          .from(avatarBucket)
          .remove([existingUser.avatarPath]);

        if (deleteError) {
          console.error("Old avatar deletion error:", deleteError);
        }
      }

      return res.json({
        message: "Avatar uploaded successfully",
        user,
      });
    } catch (databaseError) {
      // Clean up the newly uploaded image if the database update fails.
      await supabase.storage.from(avatarBucket).remove([filePath]);
      throw databaseError;
    }
  } catch (error) {
    console.error("Upload avatar error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

// DELETE /api/users/me/avatar
export const deleteMyAvatar = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const existingUser = await prisma.user.findUnique({
      where: { id: userId },
      select: { avatarPath: true },
    });

    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }

    if (!existingUser.avatarPath) {
      return res.status(400).json({ message: "User has no avatar" });
    }

    const user = await prisma.user.update({
      where: { id: userId },
      data: {
        avatarUrl: null,
        avatarPath: null,
      },
      select: userSelect,
    });

    const { error: deleteError } = await supabase.storage
      .from(avatarBucket)
      .remove([existingUser.avatarPath]);

    if (deleteError) {
      console.error("Supabase avatar deletion error:", deleteError);
    }

    return res.json({
      message: "Avatar deleted successfully",
      user,
    });
  } catch (error) {
    console.error("Delete avatar error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};

// GET /api/users/me/favorites
export const getMyFavorites = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ message: "Authentication required" });
    }

    const favorites = await prisma.favorite.findMany({
      where: { userId },
      include: {
        recipe: {
          select: {
            id: true,
            title: true,
            slug: true,
            description: true,
            image: true,
            prepTime: true,
            cookTime: true,
            totalTime: true,
            servings: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return res.json({ favorites });
  } catch (error) {
    console.error("Get my favorites error:", error);
    return res.status(500).json({ message: "Something went wrong" });
  }
};
