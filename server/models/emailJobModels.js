import mongoose from "mongoose";

const batchSchema = new mongoose.Schema({
  batchId: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["processing", "completed", "failed"],
    default: "pprocessing",
  },
  successEmails: {
    type: [String],
    default: [],
  },
  errorEmails: {
    type: [
      {
        email: {
          type: String,
          required: true,
        },
        error: {
          type: String,
          required: true,
        },
      },
    ],
    default: [],
  },
});

const emailJobSchema = new mongoose.Schema({
  jobId: {
    type: String,
    required: true,
  },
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
  batches: [batchSchema],
});

// Middleware to update isProcessing field
emailJobSchema.post("save", async function (doc) {
  await updateIsProcessing(doc);
});

emailJobSchema.post("updateOne", async function (doc) {
  const emailJob = await this.model.findOne(this.getQuery());
  await updateIsProcessing(emailJob);
});

emailJobSchema.post("findOneAndUpdate", async function (doc) {
  const emailJob = await this.model.findOne(this.getQuery());
  await updateIsProcessing(emailJob);
});

async function updateIsProcessing(doc) {
  if (doc) {
    const allBatchesCompleted = doc.batches.every(
      (batch) => batch.status !== "processing"
    );
    if (allBatchesCompleted && doc.isProcessing) {
      doc.isProcessing = false;
      await doc.save();
    }
  }
}

const EmailJob = mongoose.model("EmailJob", emailJobSchema);
export default EmailJob;
