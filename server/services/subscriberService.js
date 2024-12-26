
import { getAllSubscribers, addSubscriber} from '../repositories/subscriberRepository.js';

export const addSubscribers = async (email) => {
  try {
    const existingSubscribers = await getAllSubscribers();
    if (existingSubscribers.some(sub => sub.email === email)) {
      throw new Error('Email is already subscribed');
    }
    return await addSubscriber(email);
  } catch (error) {
    throw new Error(error.message);
  }
};

export const getSubscribers = async () => {
  return await getAllSubscribers();
};

export default {addSubscribers, getSubscribers};
