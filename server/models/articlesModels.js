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
    required: false,
  },
  author: {
    type: String,
    required: false,
  },
  authorInfo: {
    type: String,
    required: false,
  },
  authorBookImgUrl: {
    type: String,
    required: false,
  },
  htmlContent:{
    type: String,
    required: false,
  },
  content:{
    type: String,
    required: false,
  },
  category: {
    type: String,
    required: false,
  },
  month: {
    type: Number,
    required: false,
  },
  year: {
    type: Number,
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
