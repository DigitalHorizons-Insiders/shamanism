import Subscriber from "../models/subscriberModels.js";
export const addSubscriber = async (email, type) => {
  try {
    let subscriberData = { email };
    if (type) {
      subscriberData.type = type;
    }
    const subscriber = new Subscriber(subscriberData);
    await subscriber.save();
    return subscriber;
  } catch (error) {
    throw new Error("Error adding subscriber: " + error.message);
  }
};

export const getAllSubscribers = async () => {
  try {
    return await Subscriber.find({ isDeleted: false });
  } catch (error) {
    throw new Error("Error fetching subscribers: " + error.message);
  }
};

export default { addSubscriber, getAllSubscribers };
