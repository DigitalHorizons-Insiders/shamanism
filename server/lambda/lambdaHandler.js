const AWS = require("aws-sdk");
const axios = require("axios");

AWS.config.update({ region: "us-east-1" });

const ses = new AWS.SES();

const sendEmail = async (subscriber, emailContent) => {
  const encodedEmail = encodeURIComponent(subscriber.email);
  const params = {
    Destination: {
      ToAddresses: [subscriber.email],
    },
    Message: {
      Body: {
        Html: {
          Data: emailContent.htmlBody.replace("{{user_email}}", encodedEmail),
        },
      },
      Subject: { Data: emailContent.subject },
    },
    Source: "info@theshamanicpath.co.uk",
  };
  return ses.sendEmail(params).promise();
};

const handler = async (event) => {
  try {
    console.log(
      `Received event from SQS: ${JSON.stringify(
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

      const startTime = Date.now();
      let errorEmails = [];

      for (const subscriber of batch) {
        try {
          const response = await sendEmail(subscriber, emailContent);
          console.log(
            `[${new Date().toISOString()}] Email sent to :`,
            subscriber?.email,
            response
          );
          console.log(`[${new Date().toISOString()}] SES Response :`, response);
        } catch (error) {
          errorEmails.push({
            email: subscriber.email,
            error: error.message,
          });
          console.log(
            `[${new Date().toISOString()}] Error sending email to ${
              subscriber.email
            }:`,
            error.message
          );
        }
      }

      const endTime = Date.now();
      const totalTime = endTime - startTime;
      const status = errorEmails.length === 0 ? "completed" : "failed";
      console.log(
        `[${new Date().toISOString()}] Batch ${batchId} status: ${status}, total time taken: ${
          totalTime / 1000
        }s`
      );

      await axios.post(
        "https://api.theshamanicpath.co.uk/api/email/update-batch-status",
        {
          jobId,
          batchId,
          status,
          errorEmails,
          totalTime,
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
      statusCode: 400,
      body: JSON.stringify("Error processing event" + error.message),
    };
  }
};

module.exports = { handler };
