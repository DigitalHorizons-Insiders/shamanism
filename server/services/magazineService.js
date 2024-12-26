import {
  fetchMagazines,
  getSortedMagazinesFromDB,
  findMagazineByFilename,
  findMagazineById,
  saveNewMagazine,
} from "../repositories/magazineRepository.js";
import path from "path";
import fs from "fs";
import { dirname } from "path";
import { fileURLToPath } from "url";
import Magazine from "../models/magazinesModels.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Utility to construct file paths
const getFilePath = (fileName) =>
  path.join(__dirname, "../uploads/magazines", fileName);

const getImagePath = (imageName) =>
  path.join(__dirname, "../uploads/coverImages", imageName);

// Utility to generate file URLs
const getFileUrl = (fileName) => `/uploads/magazines/${fileName}`;
const getImageUrl = (fileName) => `/uploads/coverImages/${fileName}`;

// Service to fetch all magazines with URLs
export const getAllMagazineServices = async () => {
  try {
    const magazines = await fetchMagazines();
    return magazines.map((magazine) => ({
      ...magazine,
      fileUrl: getFileUrl(magazine.filePath),
      coverImageUrl: getImageUrl(magazine.coverImage),
    }));
  } catch (error) {
    throw new Error(`Error fetching magazines: ${error.message}`);
  }
};

// Service to fetch a magazine by its filename
export const fetchMagazine = async (filename) => {
  try {
    const magazine = await findMagazineByFilename(filename);

    if (magazine) {
      const filePath = getFilePath(magazine.filePath);
      if (fs.existsSync(filePath)) {
        return filePath;
      }
    }
    return null; // File not found
  } catch (error) {
    throw new Error(`Error fetching magazine by filename: ${error.message}`);
  }
};

// Service to fetch a magazine by its ID
export const fetchMagazineById = async (id) => {
  try {
    const magazine = await findMagazineById(id);

    if (magazine) {
      const filePath = getFilePath(magazine.filePath);
      if (fs.existsSync(filePath)) {
        return {
          fileUrl: getFileUrl(magazine.filePath),
          title: magazine.title,
          description: magazine.description,
        };
      }
    }
    return null; // File not found
  } catch (error) {
    throw new Error(`Error fetching magazine by ID: ${error.message}`);
  }
};

// Service to save a new magazine
export const saveMagazine = async (req) => {
  try {
    const magazineData = {
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      price: req.body.price,
      filePath: req.body.magazineS3Url,
      coverImage: req.body.coverImageS3Url,
      publishDate: req.body.publishDate || new Date(),
    };

    const newMagazine = await saveNewMagazine(magazineData);
    return newMagazine;
  } catch (error) {
    throw error;
  }
};

// Service to fetch sorted magazines with pagination
export const getSortedMagazines = async ({ page, limit, sortOrder }) => {
  try {
    const pageNumber = parseInt(page, 10) || 1;
    const pageSize = parseInt(limit, 10) || 10;
    const skip = (pageNumber - 1) * pageSize;

    return await getSortedMagazinesFromDB({ skip, limit: pageSize, sortOrder });
  } catch (error) {
    throw new Error(`Error fetching sorted magazines: ${error.message}`);
  }
};

export const getLatestMagazine = async (req, res) => {
  try {
    const latestMagazine = await Magazine.findOne({ isActive: true }).sort({
      _id: -1,
    });

    if (!latestMagazine) {
      return res.status(404).json({ error: "No active magazines found." });
    }

    // Construct the URLs for the magazine file and cover image
    const fileUrl = getFileUrl(latestMagazine.filePath);
    const coverImageUrl = getImageUrl(latestMagazine.coverImage);

    // Return the latest magazine with its file and cover image URLs
    res.status(200).json({
      ...latestMagazine.toObject(),
      fileUrl,
      coverImageUrl,
    });
  } catch (error) {
    console.error("Error fetching latest magazine:", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
