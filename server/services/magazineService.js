import {
  fetchMagazines,
  getSortedMagazinesFromDB,
  findMagazineByFilename,
  findMagazineById,
  saveNewMagazine,
  updateEmailContent,
} from "../repositories/magazineRepository.js";
import Magazine from "../models/magazinesModels.js";

// Service to fetch all magazines with URLs
export const getAllMagazineServices = async () => {
  try {
    const magazines = await fetchMagazines();
    return magazines;
  } catch (error) {
    throw new Error(`Error fetching magazines: ${error.message}`);
  }
};
// service to update the email field
export const updateMagazineEmailContent = async (
  magazineId,
  emailSubject,
  emailHtmlContent
) => {
  if (!magazineId) {
    throw new Error("Magazine ID is required");
  }

  if (!emailSubject || !emailHtmlContent) {
    throw new Error("Email subject and HTML content are required");
  }

  try {
    const updatedMagazine = await updateEmailContent(
      magazineId,
      emailSubject,
      emailHtmlContent
    );

    if (!updatedMagazine) {
      throw new Error("Magazine not found");
    }

    return updatedMagazine;
  } catch (error) {
    throw new Error(`Error in magazine service: ${error.message}`);
  }
};

// Service to fetch a magazine by its filename
export const fetchMagazine = async (filename) => {
  try {
    const magazine = await findMagazineByFilename(filename);

    if (magazine) {
      return magazine.filePath;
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
      return magazine;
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
      emailSubject: req.body.emailSubject,
      emailHtmlContent: req.body.emailHtmlContent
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

    // Return the latest magazine with its file and cover image URLs
    res.status(200).json(latestMagazine);
  } catch (error) {
    console.error("Error fetching latest magazine:", error.message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
