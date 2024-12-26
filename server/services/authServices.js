import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { findAdminByEmail } from "../repositories/authRepository.js";
import { createUserService } from "../services/usersServices.js";
import { findUserByEmail } from "../repositories/userRepository.js";

dotenv.config();

export const loginAdmin = async (email, password) => {
  const admin = await findAdminByEmail(email);
  console.log("hello");
  if (!admin) {
    throw new Error("Admin not found");
  }
  const isPasswordValid = await bcrypt.compare(password, admin.password);
  if (!isPasswordValid) {
    throw new Error("Invalid password");
  }
  const token = jwt.sign(
    { id: admin._id, email: admin.email, role: "admin" },
    process.env.JWT_SECRET,
    {
      expiresIn: "1440m",
    }
  );

  return token;
};

export const loginUser = async (userinfo) => {
  try {
    const user = await findUserByEmail(userinfo.email);

    if (!user) {
      const newUser = await createUserService(userinfo);
      const token = jwt.sign(
        { id: newUser._id, email: newUser.email, role: "user" },
        process.env.JWT_SECRET,
        {
          expiresIn: "1440m",
        }
      );
      return token;
    } else {
      const token = jwt.sign(
        { id: user._id, email: user.email, role: "user" },
        process.env.JWT_SECRET,
        {
          expiresIn: "1440m",
        }
      );
      return token;
    }
  } catch (error) {
    throw new Error(error.message);
  }
};
