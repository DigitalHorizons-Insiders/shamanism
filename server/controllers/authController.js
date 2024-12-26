import { loginAdmin, loginUser } from "../services/authServices.js";

export const adminLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const token = await loginAdmin(email, password);
    res.status(200).json({
      message: "Login Successful",
      token,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

export const userLogin = async (req, res) => {
  try {
    const token = await loginUser(req.body);
    res.status(200).json({ token });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error logging in user", error: error.message });
  }
};
