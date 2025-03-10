import Magazine from "../models/magazinesModels.js";

export const fetchMagazines = async () => {
  try {
    const magazines = await Magazine.find().sort({ createdAt: -1 }).lean();
    return magazines;
  } catch (error) {
    throw new Error("Error fetching the magazines from the database");
  }
};

export const updateEmailContent = async (magazineId, emailSubject, emailHtmlContent) => {
  try {
    const updatedMagazine = await Magazine.findByIdAndUpdate(
      magazineId,
      {
        $set: {
          emailSubject,
          emailHtmlContent
        }
      },
      { new: true }
    );
    return updatedMagazine;
  } catch (error) {
    throw new Error(`Error updating magazine email content: ${error.message}`);
  }
};

export const findMagazineByFilename = async (filename) => {
  return await Magazine.findOne({ filePath: filename });
};

export const findMagazineById = async (id) => {
  return await Magazine.findOne({ _id: id });
};

export const saveNewMagazine = async (magazineData) => {
  const newMagazine = new Magazine(magazineData);
  await newMagazine.save();
};

export const getSortedMagazinesFromDB = async ({ skip, limit, sortOrder }) => {
  const sortDirection = sortOrder === "asc" ? 1 : -1;
  return await Magazine.find()
    .sort({ publishDate: sortDirection })
    .skip(skip)
    .limit(limit);
};
