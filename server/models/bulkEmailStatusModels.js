import mongoose from "mongoose";

const bulkEmailStatusSchema = new mongoose.Schema({
  isProcessing: {
    type: Boolean,
    required: true,
    default: false,
  },
  lastStartedAt: {
    type: Date,
    default: null,
  },
  lastCompletedAt: {
    type: Date,
    default: null,
  },
});

const BulkEmailStatus = mongoose.model(
  "BulkEmailStatus",
  bulkEmailStatusSchema
);
export default BulkEmailStatus;
