
import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.js";

export const createContactMessage = async (
  req: Request,
  res: Response,
) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validate required fields
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string"
    ) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Remove unnecessary whitespace
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    // Validate empty fields
    if (
      !trimmedName ||
      !trimmedEmail ||
      !trimmedSubject ||
      !trimmedMessage
    ) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // Validate field lengths
    if (
      trimmedName.length < 2 ||
      trimmedName.length > 80 ||
      trimmedEmail.length > 254 ||
      trimmedSubject.length < 3 ||
      trimmedSubject.length > 120 ||
      trimmedMessage.length < 10 ||
      trimmedMessage.length > 3000
    ) {
      return res.status(400).json({
        message: "Please check the length of your information",
      });
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(trimmedEmail)) {
      return res.status(400).json({
        message: "Please provide a valid email address",
      });
    }

    // Save message to database
    await prisma.contactMessage.create({
      data: {
        name: trimmedName,
        email: trimmedEmail,
        subject: trimmedSubject,
        message: trimmedMessage,
      },
    });

    return res.status(201).json({
      message: "Your message has been sent successfully.",
    });
  } catch (error) {
    console.error("Create contact message error:", error);

    return res.status(500).json({
      message: "Something went wrong. Please try again later.",
    });
  }
};
