import type { Request, Response } from "express";
import prisma from "../lib/prisma.js";
import { analyzeGithubProfile } from "../services/github.js";

export const analyzeProfile = async (
  req: Request,
  res: Response
) => {
  try {
    const { username } = Array.isArray(req.params) ? req.params[0] : req.params ;
    if(!username) return ; 
    const data = await analyzeGithubProfile(username);

    return res.status(200).json({
      success: true,
      message: "Profile analyzed successfully",
      data,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllProfiles = async (
  req: Request,
  res: Response
) => {
  try {
    const profiles = await prisma.githubProfile.findMany({
      orderBy: {
        followers: "desc",
      },
    });

    return res.status(200).json({
      success: true,
      count: profiles.length,
      data: profiles,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getSingleProfile = async (
  req: Request,
  res: Response
) => {
  try {
    const { username } = Array.isArray(req.params)? req.params[0] : req.params ;
    const profile = await prisma.githubProfile.findUnique({
      where: {
        username,
      },
    });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
  })
} 
};