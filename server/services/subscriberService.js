import Subscriber from "../models/subscriberModels.js";
import {
  getAllSubscribers,
  addSubscriber,
} from "../repositories/subscriberRepository.js";

export const addSubscribers = async (email, type) => {
  try {
    const existingSubscriber = await Subscriber.findOne({ email });
    if (existingSubscriber) {
      throw new Error("Subscriber already exists");
    }
    return await addSubscriber(email, type);
  } catch (error) {
    throw new Error(error.message);
  }
};

export const getSubscribers = async () => {
  return await getAllSubscribers();
};

export default { addSubscribers, getSubscribers };
