import mongoose from "mongoose";

const bulkEmailLogSchema = new mongoose.Schema({
  totalEmails: { type: Number, required: true },
  successCount: { type: Number, required: true },
  failureCount: { type: Number, required: true },
  sentEmails: [{ type: String }],
  failedEmails: [{ email: String, error: String }],
  createdAt: { type: Date, default: Date.now },
});

const BulkEmailLog = mongoose.model("BulkEmailLog", bulkEmailLogSchema);
export default BulkEmailLog;
