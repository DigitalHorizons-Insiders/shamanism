import EmailJob from "../models/emailJobModels.js";
import Subscriber from "../models/subscriberModels.js";
import { findMagazineById } from "../repositories/magazineRepository.js";
import { sqs } from "../config/awsConfig.js";
import { v4 as uuidv4 } from "uuid";
import { logger } from "../middleware/loggerMiddleware.js";

const BATCH_SIZE = parseInt(process.env.EMAIL_BATCH_SIZE, 10) || 10;

export const processEmailBatches = async (mode, testEmails, magazineId) => {
  const existingJob = await EmailJob.findOne({ isProcessing: true });
  if (existingJob) {
    throw new Error("An email job is already in progress.");
  }

  const subscribers = await getSubscribers(mode, testEmails);
  logger.info(`Total subscribers: ${subscribers.length}`);
  const totalSubscribers = subscribers.length;

  if (totalSubscribers === 0) {
    throw new Error("No subscribers found to send emails to.");
  }
  const magazine = await findMagazineById(magazineId);
  if (!magazine) {
    throw new Error("Magazine not found");
  }

  const emailContent = {
    subject: magazine.emailSubject,
    htmlBody: magazine.emailHtmlContent,
  };

  const jobId = uuidv4();
  const batches = createBatches(subscribers);
  const batchStatuses = batches.map((batch, index) => ({
    batchId: `${jobId}-${index}`,
    status: "processing",
  }));

  const emailJob = new EmailJob({
    jobId,
    isProcessing: true,
    lastStartedAt: new Date(),
    batches: batchStatuses,
  });

  await emailJob.save();

  await sendBatchesToSQS(batches, emailContent, jobId);

  return {
    message: `Email Batches sent to queue.`,
    jobId,
  };
};

const sendBatchesToSQS = async (batches, emailContent, jobId) => {
  const startTime = new Date();
  logger.info(
    `Sending ${
      batches.length
    } batches to SQS. Timestamp: ${new Date().toISOString()}`
  );
  for (const [index, batch] of batches.entries()) {
    const params = {
      MessageBody: JSON.stringify({
        jobId,
        batchId: `${jobId}-${index}`,
        batch,
        emailContent,
      }),
      QueueUrl: process.env.AWS_SQS_QUEUE_URL,
      MessageGroupId: jobId, // Required for FIFO queues
    };
    await sqs.sendMessage(params).promise();
    const endTime = new Date();
    logger.info(
      `Batch ${index} sent to SQS. Timestamp: ${new Date().toISOString()}`
    );
    logger.info(`Time taken: ${(endTime - startTime) / 1000}s`);
  }
};

const getSubscribers = async (mode, testEmails) => {
  return mode === "production"
    ? await Subscriber.find({ isDeleted: false }).exec()
    : testEmails.map((email) => ({ email }));
};

const createBatches = (subscribers) => {
  const batches = [];
  for (let i = 0; i < subscribers.length; i += BATCH_SIZE) {
    batches.push(subscribers.slice(i, i + BATCH_SIZE));
  }
  return batches;
};

export const resetBulkEmailStatus = async () => {
  await EmailJob.updateMany({ isProcessing: true }, { isProcessing: false });
};

export const getBulkEmailStatus = async () => {
  const status = await EmailJob.findOne();
  return status || { isProcessing: false };
};

export const updateBatchStatusInDB = async (
  jobId,
  batchId,
  status,
  errorEmails
) => {
  await EmailJob.updateOne(
    { jobId, "batches.batchId": batchId },
    {
      $set: {
        "batches.$.status": status,
        "batches.$.errorCount": errorEmails.length,
        "batches.$.errorEmails": errorEmails,
      },
    }
  );
};
