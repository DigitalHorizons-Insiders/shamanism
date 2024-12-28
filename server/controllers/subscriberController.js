import {
  addSubscribers,
  filterSubscribers,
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

export const filter_Subscribers = async (req, res) => {
  try {
    const {
      pageNumber = 1,
      pageSize = 10,
      sort = "asc",
      filter,
      searchQuery,
    } = req.body;

    const result = await filterSubscribers(
      parseInt(pageNumber),
      parseInt(pageSize),
      sort,
      filter,
      searchQuery
    );

    return res.status(200).json(result);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
