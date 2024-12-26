import BulkEmailLog from "../models/bulkEmailLogModels.js";
import BulkEmailStatus from "../models/bulkEmailStatusModels.js";
import Subscriber from "../models/subscriberModels.js";
import { ses } from "../config/awsConfig.js";
import { logger } from "../middleware/loggerMiddleware.js";

const BATCH_SIZE = 50;
const MAX_EMAILS_PER_SECOND = 10;

export const sendEmails = async (mode, testEmails) => {
  let status = await BulkEmailStatus.findOne();
  if (!status) {
    status = new BulkEmailStatus({ isProcessing: false });
    await status.save();
  }
  if (status.isProcessing) {
    throw new Error("Email sending is already in progress.");
  }

  status.isProcessing = true;
  status.lastStartedAt = new Date();
  await status.save();

  const subscribers = await getSubscribers(mode, testEmails);
  const totalSubscribers = subscribers.length;

  if (totalSubscribers === 0) {
    status.isProcessing = false;
    await status.save();
    throw new Error("No subscribers found to send emails to.");
  }

  const results = await processEmailBatches(subscribers, mode);
  const successCount = results.filter((result) => result.success).length;
  const failureCount = results.filter((result) => !result.success).length;
  const sentEmails = results
    .filter((result) => result.success)
    .map((result) => result.email);
  const failedEmails = results
    .filter((result) => !result.success)
    .map((result) => ({ email: result.email, error: result.error }));

  const emailLog = new BulkEmailLog({
    totalEmails: totalSubscribers,
    successCount,
    failureCount,
    sentEmails,
    failedEmails,
  });
  await emailLog.save();

  status.isProcessing = false;
  status.lastCompletedAt = new Date();
  await status.save();

  return {
    message: `Email sending completed. Success: ${successCount}, Failures: ${failureCount}.`,
    logId: emailLog._id,
  };
};

const sendEmail = async (subscribers, mode) => {
  try {
    const destinations = subscribers.map((subscriber) => ({
      Destination: { ToAddresses: [subscriber.email] },
      ReplacementTemplateData: JSON.stringify({
        name: subscriber.email.split("@")[0], // Use email username as name
        email: subscriber.email,
      }),
    }));

    const response = await ses
      .sendBulkTemplatedEmail({
        Source: process.env.SES_FROM_EMAIL || "sironshakya10@gmail.com",
        Template: process.env.SES_TEMPLATE_NAME || "MagazineTemplate",
        DefaultTemplateData: JSON.stringify({
          name: "Subscriber",
          email: "",
        }),
        Destinations: destinations,
      })
      .promise();

    // Track results
    const results = response.Status.map((status, index) => ({
      email: subscribers[index].email,
      success: status.Status === "Success",
      error: status.Error || null,
      messageId: status.MessageId,
    }));

    return results;
  } catch (err) {
    logger.error(`Bulk email sending failed: ${err.message}`);
    throw err;
  }
};

const processEmailBatches = async (subscribers, mode) => {
  const batches = createBatches(subscribers);
  const results = [];

  for (const batch of batches) {
    const batchResults = await sendEmail(batch, mode);
    results.push(...batchResults);
    await delay();
  }

  return results;
};

const getSubscribers = async (mode, testEmails) => {
  return mode === "production"
    ? await Subscriber.find({ isSent: false }).exec()
    : testEmails.map((email) => ({ email }));
};

const createBatches = (subscribers) => {
  const batches = [];
  for (let i = 0; i < subscribers.length; i += BATCH_SIZE) {
    batches.push(subscribers.slice(i, i + BATCH_SIZE));
  }
  return batches;
};

const delay = () =>
  new Promise((resolve) =>
    setTimeout(resolve, (1000 / MAX_EMAILS_PER_SECOND) * BATCH_SIZE)
  );

export const resetBulkEmailStatus = async () => {
  const status = await BulkEmailStatus.findOne();
  status.isProcessing = false;
  await status.save();
};

export const getBulkEmailStatus = async () => {
  const status = await BulkEmailStatus.findOne();
  return status || { isProcessing: false };
};
