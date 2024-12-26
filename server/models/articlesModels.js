import mongoose from "mongoose";

const articleSchema = new mongoose.Schema({
  backgroundImageUrl: {
    type: String,
    required: true,
  },
  heading: {
    type: String,
    required: true,
  },
  subHeading: {
    type: String,
    required: true,
  },
  author: {
    type: String,
    required: true,
  },
  authorInfo: {
    type: String,
    required: true,
  },
  authorBookImgUrl: {
    type: String,
    required: false,
  },
  quote: {
    type: String,
    required: false,
  },
  content: {
    type: [],
    required: false,
  },
  category: {
    type: String,
    required: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
  views: {
    type: Number,
    default: 0,
  },
});

// Middleware to update the updatedAt timestamp before saving
articleSchema.pre("save", function (next) {
  this.updatedAt = new Date();
  next();
});

const Article = mongoose.model("Article", articleSchema);

export default Article;
