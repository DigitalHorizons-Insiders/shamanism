import User from "../models/usersModels.js";

// Find a user by ID
// export const findUserById = async (userId) => {
//   return await User.findById(userId);
// };

export const findAllUsers = async () => {
  return await User.find();
};

export const createUserInDB = async (userData) => {
  const user = new User(userData);
  return await user.save();
};

export const findUserByEmail = async (email) => {
  const user = await User.findOne({
    email,
  });
  return user;
};

// // Update a user by ID
// export const updateUserInDB = async (userId, updateData) => {
//   return await User.findByIdAndUpdate(userId, updateData, { new: true });
// };

// // Delete a user by ID
// export const deleteUserInDB = async (userId) => {
//   return await User.findByIdAndDelete(userId);
// };
