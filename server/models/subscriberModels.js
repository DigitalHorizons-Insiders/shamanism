import mongoose from "mongoose";

const subscriberSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, trim: true },
  subscribedAt: { type: Date, required: false, default: Date.now },
  type: { type: String, required: false, default: "shamanism" },
});

const Subscriber = mongoose.model("Subscriber", subscriberSchema);

export default Subscriber;
