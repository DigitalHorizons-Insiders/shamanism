import mongoose from "mongoose";

const magazineSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    category: { type: String, required: false, default: "Shamanism" },
    description: { type: String, required: true },
    filePath: { type: String, required: true }, // Path of the magazine file
    coverImage: { type: String, required: true }, // Path of the cover image
    price: { type: Number, required: false, default: 0 },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
    isActive: { type: Boolean, default: true },
    publishDate: { type: Date, default: Date.now },
    emailHtmlContent: { type: String, required: false },
    emailSubject: { type: String, required: false },
  },
  { timestamps: true }
);

const Magazine = mongoose.model("Magazine", magazineSchema);

export default Magazine;
