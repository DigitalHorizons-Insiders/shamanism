import {
  updateAllSigns_S,
  getAllSigns_S,
  updateSign_S,
} from "../services/astrologyService.js";

export async function updateAllSigns(req, res) {
  try {
    const zodiacData = req.body;

    if (!Array.isArray(zodiacData)) {
      return res.status(400).json({
        success: false,
        message: "Request body must be an array of zodiac signs",
      });
    }

    const result = await updateAllSigns_S(zodiacData);

    res.status(200).json({
      success: true,
      message: "Zodiac signs updated successfully",
      data: result,
    });
  } catch (error) {
    console.error("Error updating zodiac signs:", error);
    res.status(500).json({
      success: false,
      message: "Error updating zodiac signs",
      error: error.message,
    });
  }
}

export async function updateSign(req, res) {
  try {
    const { id } = req.params;
    const zodiacData = req.body;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Id is required",
      });
    }

    await updateSign_S(id, zodiacData);

    res.status(200).json({
      success: true,
      message: "Zodiac sign updated successfully",
    });
  } catch (error) {
    console.error("Error updating zodiac sign:", error);
    res.status(500).json({
      success: false,
      message: "Error updating zodiac sign",
      error: error.message,
    });
  }
}

export async function getAllSigns(req, res) {
  try {
    const signs = await getAllSigns_S();

    res.status(200).json({
      success: true,
      data: signs,
    });
  } catch (error) {
    console.error("Error fetching zodiac signs:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching zodiac signs",
      error: error.message,
    });
  }
}
