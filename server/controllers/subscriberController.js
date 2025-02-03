import {
  addSubscribers,
  filterSubscribers,
  unsubscribeService,
} from "../services/subscriberService.js";

import { sendEmail } from "../services/magazineEmailService.js";

export const addSubscriber = async (req, res) => {
  try {
    const { email, type } = req.body;
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const subscriber = await addSubscribers(email, type);
    const emailSent = await sendEmail(email);
    if(emailSent.success){
      return res
      .status(200)
      .json({ message: "Subscribed successfully", subscriber });
    } else {
      return res
      .status(200)
      .json({ message: "Couldn't send email", subscriber });
    }
    
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const filterSubscriber = async (req, res) => {
  try {
    const {
      pageNumber = 1,
      pageSize = 10,
      sort = "asc",
      filter,
      searchQuery,
      type,
    } = req.body;

    const result = await filterSubscribers(
      parseInt(pageNumber),
      parseInt(pageSize),
      sort,
      filter,
      searchQuery,
      type
    );

    return res.status(200).json(result);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const unsubscribeSubscriber = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    await unsubscribeService(email);
    return res.status(200).json({ message: "Unsubscribed successfully" });
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};
