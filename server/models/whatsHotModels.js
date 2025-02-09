import { Schema, model } from "mongoose";

const itemSchema = new Schema({
  title: { type: String, required: true },
  author: { type: String, required: false },
  content: { type: String, required: true },
  price: { type: String, required: true },
  available: { type: String, required: true },
  image: { type: String, required: true },
});

const postSchema = new Schema({
  month: { type: String, required: true },
  year: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  body: { type: String, required: true },
  coverImage: { type: String, required: true },
  sections: [itemSchema],
});

const Post = model("Post", postSchema);
export default Post;
