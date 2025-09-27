import EmailJob from "../models/emailJobModels.js";
import Subscriber from "../models/subscriberModels.js";
import { findMagazineById } from "../repositories/magazineRepository.js";
import { sqs, ses } from "../config/awsConfig.js";
import { v4 as uuidv4 } from "uuid";

const BATCH_SIZE = parseInt(process.env.EMAIL_BATCH_SIZE, 10) || 10;

export const processEmailBatches = async (mode, testEmails, magazineId) => {
  const existingJob = await EmailJob.findOne({ isProcessing: true });
  if (existingJob) {
    throw new Error("An email job is already in progress.");
  }

  const subscribers = await getSubscribers(mode, testEmails);
  console.log(`Total subscribers: ${subscribers.length}`);
  const totalSubscribers = subscribers.length;

  if (totalSubscribers === 0) {
    throw new Error("No subscribers found to send emails to.");
  }
  const magazine = await findMagazineById(magazineId);
  if (!magazine) {
    throw new Error("Magazine not found");
  }
  if (!magazine.emailSubject || magazine.emailSubject.trim().length === 0) {
    throw new Error("Email subject is missing or empty");
  }

  // Check if email HTML content exists and has length > 0
  if (
    !magazine.emailHtmlContent ||
    magazine.emailHtmlContent.trim().length === 0
  ) {
    throw new Error("Email HTML content is missing or empty");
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
  console.log(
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
    console.log(
      `Batch ${index} sent to SQS. Timestamp: ${new Date().toISOString()}`
    );
    console.log(`Time taken: ${(endTime - startTime) / 1000}s`);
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

export const sendEmail = async (email) => {
  try {
    if (!email || !email.includes("@") || !email.includes(".")) {
      throw new Error("Invalid email address");
    }
    const params = {
      Source: process.env.FROM_EMAIL_ADDRESS,
      Destination: {
        ToAddresses: [email],
      },
      Message: {
        Subject: {
          Data: "Welcome to Shamanism - Thank You for Subscribing!",
          Charset: "UTF-8",
        },
        Body: {
          Text: {
            Data: "Thank you for subscribing to Shamanism! We're excited to have you join our spiritual journey. You'll receive our latest updates, insights, and spiritual guidance directly in your inbox.",
            Charset: "UTF-8",
          },
          Html: {
            Data: `
              <!DOCTYPE html>
              <html>
                <head>
                  <meta charset="UTF-8">
                  <meta name="viewport" content="width=device-width, initial-scale=1.0">
                </head>
                <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
                  <table role="presentation" style="width: 100%; border-collapse: collapse;">
                    <tr>
                      <td style="padding: 0;">
                        <table role="presentation" style="width: 100%; max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
                          <!-- Header -->
                          <tr>
                            <td style="background: linear-gradient(135deg, #e67e22, #f39c12); padding: 40px 20px; text-align: center;">
                              <h1 style="color: #ffffff; margin: 0; font-size: 28px;">Welcome to Shamanism</h1>
                            </td>
                          </tr>
                          
                          <!-- Main Content -->
                          <tr>
                            <td style="padding: 40px 30px;">
                              <table role="presentation" style="width: 100%;">
                                <tr>
                                  <td>
                                    <h2 style="color: #e67e22; margin: 0 0 20px; font-size: 24px;">Thank You for Subscribing!</h2>
                                    <p style="color: #666666; font-size: 16px; line-height: 1.6; margin: 0 0 20px;">
                                      We're thrilled to welcome you to our spiritual community. Your journey into the ancient wisdom of Shamanism begins here. Stay tuned for our latest updates and spiritual guidance.
                                    </p>
                                  </td>
                                </tr>
                              </table>
                            </td>
                          </tr>
    
                          <!-- Divider -->
                          <tr>
                            <td style="padding: 0 30px;">
                              <div style="height: 1px; background-color: #e0e0e0;"></div>
                            </td>
                          </tr>
    
                          <!-- Footer -->
                          <tr>
                            <td style="padding: 20px 30px; background-color: #e67e22; color: #ffffff; text-align: center; font-size: 14px;">
                              <p style="margin: 0;">© 2025 Shamanism. All rights reserved.</p>
                              <p style="margin: 10px 0 0;">
                                <a href="#" style="color: #ffffff; text-decoration: underline;">Privacy Policy</a>
                              </p>
                            </td>
                          </tr>
                        </table>
                      </td>
                    </tr>
                  </table>
                </body>
              </html>
            `,
            Charset: "UTF-8",
          },
        },
      },
    };
    console.log("this is the param", params);
    const result = await ses.sendEmail(params).promise();
    console.log(result);
    return { success: true, messageId: result.MessageId };
  } catch (error) {
    console.error("Error sending email:", error);
    throw new Error("Failed to send email");
  }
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
