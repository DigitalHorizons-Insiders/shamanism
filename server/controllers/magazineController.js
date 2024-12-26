import {
  getSortedMagazines,
  fetchMagazine,
  fetchMagazineById,
  saveMagazine,
  getAllMagazineServices,
} from "../services/magazineService.js";

export const getAllMagazinesController = async (req, res) => {
  try {
    const magazines = await getAllMagazineServices();
    if (magazines) {
      res.send(magazines);
    } else {
      res.status(404).json({
        message:
          "Magazine fetching error or there is no magazines in the database",
      });
    }
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching magazine", error: error.message });
  }
};

export const getMagazines = async (req, res) => {
  try {
    const { filename } = req.params;
    const file = await fetchMagazine(filename);

    if (file) {
      res.sendFile(file);
    } else {
      res.status(404).json({ message: "Magazine not found" });
    }
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching magazine", error: error.message });
  }
};

export const getMagazinesById = async (req, res) => {
  try {
    const { id } = req.params;
    const file = await fetchMagazineById(id);

    if (file) {
      res.sendFile(file);
    } else {
      res.status(404).json({ message: "Magazine not found" });
    }
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching magazine", error: error.message });
  }
};

export const createMagazine = async (req, res) => {
  try {
    if (!req.body.title || !req.body.description) {
      res.write(
        `data: ${JSON.stringify({
          error: "Title and description required",
        })}\n\n`
      );
      return res.end();
    }
    // Save magazine with progress tracking
    const newMagazine = await saveMagazine(req, sendProgress);

    // Send completion event
    res.write(
      `data: ${JSON.stringify({
        status: "complete",
        message: "Magazine uploaded successfully!",
        data: newMagazine,
      })}\n\n`
    );
    res.end();
  } catch (error) {
    res.write(
      `data: ${JSON.stringify({
        status: "error",
        message: error.message,
      })}\n\n`
    );
    res.end();
  }
};

export const sortMagazines = async (req, res) => {
  try {
    const { page = 1, limit = 10, sortOrder = "desc" } = req.query;
    const magazines = await getSortedMagazines({ page, limit, sortOrder });
    res.status(200).json(magazines);
  } catch (error) {
    res.status(500).json({ message: "Error fetching the magazines", error });
  }
};

export default {
  getAllMagazinesController,
  getMagazines,
  getMagazinesById,
  createMagazine,
  sortMagazines,
};
