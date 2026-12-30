import AWS from "aws-sdk";
import dotenv from "dotenv";

dotenv.config();

// Verify required AWS credentials
if (!process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY) {
  throw new Error(
    "AWS credentials are required. Set AWS_ACCESS_KEY_ID and AWS_SECRET_ACCESS_KEY"
  );
}

// Enable loading from AWS config file
process.env.AWS_SDK_LOAD_CONFIG = 1;

const DEFAULT_REGION = "us-east-1";

// Base AWS Configuration
AWS.config.update({
  region: process.env.AWS_REGION || DEFAULT_REGION,
  credentials: new AWS.Credentials({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  }),
});

export const s3 = new AWS.S3({
  apiVersion: "2006-03-01",
  params: { Bucket: process.env.AWS_BUCKET_NAME },
  httpOptions: {
    timeout: 300000,
    connectTimeout: 300000,
  },
  maxRetries: 3,
  signatureVersion: "v4",
});

export const ses = new AWS.SES({
  apiVersion: "2010-12-01",
  region: process.env.AWS_REGION || DEFAULT_REGION,
});

export const sqs = new AWS.SQS({
  apiVersion: "2012-11-05",
  region: process.env.AWS_REGION || DEFAULT_REGION,
});
