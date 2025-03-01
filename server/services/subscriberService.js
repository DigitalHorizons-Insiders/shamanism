import Subscriber from "../models/subscriberModels.js";
import { addSubscriber } from "../repositories/subscriberRepository.js";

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

export const deleteBulkSubscribersService = async (emails, res) => {
  try {

      if (emails.length === 0) {
          throw new Error('No valid emails provided');
      }
      const emailList = emails.map(item => item.Email);
      if(emailList[0] === undefined){
        console.log("done")
        return res.status(400).json({
          success: false,
          message: `Invalid email format. There should be email field in this array `
      });
      }
      
      // const result = await Subscriber.updateMany(
      //   { email: { $in: emails }, isDeleted: false },
      //   { $set: { isDeleted: true } }
      // );

      const matchingSubscribers = await Subscriber.find({ email: { $in: emailList } });
      console.log(matchingSubscribers.length)

      ///This will completely delete the object
      const result = await Subscriber.deleteMany({
        email: { $in: emailList }
      });

    return result.modifiedCount;
  } catch (error) {
      console.error('Error in deleteBulkSubscribers service:', error);
      throw error;
  }
};

export const unsubscribeService = async (email) => {
  try {
    const result = await Subscriber.findOneAndUpdate(
      {
        email,
      },
      {
        $set: {
          isDeleted: true,
        },
      },
      { new: true }
    );

    if (!result) {
      throw new Error("Subscriber not found");
    }
  } catch (error) {
    throw new Error(error.message);
  }
};

export const filterSubscribers = async (
  pageNumber,
  pageSize,
  sort,
  filter,
  searchQuery,
  type
) => {
  try {
    const query = { isDeleted: false };

    if (filter) {
      if (filter.startDate) {
        const endDate = filter.endDate ? new Date(filter.endDate) : new Date();
        endDate.setDate(endDate.getDate() + 1);

        query.subscribedAt = {
          $gte: new Date(filter.startDate),
          $lte: endDate,
        };
      }
    }

    if (searchQuery) {
      query.email = { $regex: searchQuery, $options: "i" };
    }

    if (type) {
      query.type = type;
    }

    const subscribers = await Subscriber.find(query)
      .sort({ subscribedAt: sort?.subscribedAt === "asc" ? 1 : -1 })
      .skip((pageNumber - 1) * pageSize)
      .limit(pageSize);

    const totalSubscribers = await Subscriber.countDocuments(query);

    return {
      subscribers,
      count: totalSubscribers,
      pages: Math.ceil(totalSubscribers / pageSize),
      currentPage: pageNumber,
    };
  } catch (error) {
    throw new Error(error.message);
  }
};
