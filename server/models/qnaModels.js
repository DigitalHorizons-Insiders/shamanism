import mongoose from "mongoose";

export const validMonths = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const qnaSchema = new mongoose.Schema({
  question: { type: String, required: true },
  answer: { type: String, required: false },
  firstname: { type: String, required: false },
  lastname: { type: String, required: false },
  country: { type: String, required: false },
  city: { type: String, required: false },
  email: { type: String, required: false },
  month: { type: String, default: validMonths[new Date().getMonth()] },
  year: { type: String, default: new Date().getFullYear().toString() },
  createdAt: { type: Date, default: Date.now },
  isAnswered: { type: Boolean, default: false },
});

const Qna = mongoose.model("Qna", qnaSchema);

export default Qna;
