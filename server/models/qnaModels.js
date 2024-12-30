import mongoose from "mongoose";
const qnaSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: false },
  firstname: { type: String, required: false },
  lastname: { type: String, required: false },
  country: { type: String, required: false },
  city: { type: String, required: false },
  email: { type: String, required: false },
  createdAt: { type: Date, default: Date.now },
});
const Qna = mongoose.model("Qna", qnaSchema);
export default Qna;
