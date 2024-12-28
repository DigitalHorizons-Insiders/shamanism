import {
  addSubscribers,
  getSubscribers,
} from "../services/subscriberService.js";

export const add_Subscriber = async (req, res) => {
  try {
    const { email, type } = req.body;
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const subscriber = await addSubscribers(email, type);
    return res
      .status(200)
      .json({ message: "Subscribed successfully", subscriber });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const get_Subscribers = async (req, res) => {
  try {
    const subscribers = await getSubscribers();
    return res.status(200).json(subscribers);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
