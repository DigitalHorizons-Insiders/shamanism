import Subscriber from "../models/subscriberModels.js";

export const addSubscriber = async (email) => {
  try {
    const subscriber = new Subscriber({ email });
    await subscriber.save();
    return subscriber;
  } catch (error) {
    throw new Error("Error adding subscriber: " + error.message);
  }
};

export const getAllSubscribers = async () => {
  try {
    return await Subscriber.find();
  } catch (error) {
    throw new Error("Error fetching subscribers: " + error.message);
  }
};

export default { addSubscriber, getAllSubscribers };
