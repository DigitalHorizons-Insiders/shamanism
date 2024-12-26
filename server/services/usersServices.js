import {
  findAllUsers,
  createUserInDB,
  findUserByEmail,
} from "../repositories/userRepository.js";

export const createUserService = async (userData) => {
  if (userData.provider === "google") {
    if (!userData.googleId) {
      throw new Error("Google ID is required for Google provider");
    }
    return await createUserInDB(userData);
  } else {
    if (!userData.email || !userData.password) {
      throw new Error(
        "Email and password are required for credential authentication"
      );
    }
    userData.password = await bcrypt.hash(userData.password, 10);
    return await createUserInDB(userData);
  }
};

export const getUsersService = async () => {
  return await findAllUsers();
};

export const getUserByEmail = async (email, password) => {
  const user = await findUserByEmail(email);
};

export default { createUserService, getUsersService };
