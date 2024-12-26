import Admin from "../models/authModels.js";

export const findAdminByEmail = async (email) => {
  const admin = await Admin.findOne({ email: email });
  return admin;
};
export default findAdminByEmail;
