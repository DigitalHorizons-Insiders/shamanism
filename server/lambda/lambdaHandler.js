const AWS = require("aws-sdk");
const axios = require("axios");

AWS.config.update({ region: "us-east-1" });

const ses = new AWS.SES();

const sendEmail = async (subscribers, emailContent) => {
  const params = {
    Destination: {
      BccAddresses: subscribers.map((subscriber) => subscriber.email),
    },
    Message: {
      Body: {
        Html: { Data: emailContent.htmlBody },
      },
      Subject: { Data: emailContent.subject },
    },
    Source: "sironshakya10@gmail.com",
  };
  return ses.sendEmail(params).promise();
};

const handler = async (event) => {
  try {
    console.log(
      `Received event: ${JSON.stringify(
        event,
        null,
        2
      )} at ${new Date().toISOString()}`
    );

    if (!event.Records || !Array.isArray(event.Records)) {
      throw new Error("Invalid event structure");
    }

    for (const record of event.Records) {
      const { jobId, batchId, batch, emailContent } = JSON.parse(record.body);
      console.log(`[${new Date().toISOString()}] Processing batch: ${batchId}`);

      let successEmails = [];
      let errorEmails = [];
      let errorMessages = [];

      try {
        const response = await sendEmail(batch, emailContent);
        successEmails = batch.map((subscriber) => subscriber.email);
        console.log(`[${new Date().toISOString()}] SES response:`, response);
      } catch (error) {
        errorEmails = batch.map((subscriber) => subscriber.email);
        errorMessages.push(error.message);
        console.log(
          `[${new Date().toISOString()}] Error sending emails:`,
          error.message
        );
      }

      const status = errorEmails.length === 0 ? "completed" : "failed";
      console.log(
        `[${new Date().toISOString()}] Batch ${batchId} status: ${status}`
      );

      await axios.post(
        "https://shamanism.thedigitalhorizons.com/api/email/update-batch-status",
        {
          jobId,
          batchId,
          status,
          successEmails,
          errorEmails,
          errorMessages,
        }
      );
    }

    const response = {
      statusCode: 200,
      body: JSON.stringify("Emails sent successfully!"),
    };
    return response;
  } catch (error) {
    console.error("Error processing event:", error);
    return {
      statusCode: 500,
      body: JSON.stringify("Internal Server Error"),
    };
  }
};

module.exports = { handler };
