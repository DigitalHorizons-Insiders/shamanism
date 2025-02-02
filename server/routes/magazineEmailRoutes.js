import express from "express";
import {
  sendBulkEmails,
  checkProcessingStatus,
  resetProcessStatus,
  updateBatchStatus,
} from "../controllers/magazineEmailController.js";
import Subscriber from "../models/subscriberModels.js";
import {
  authenticateToken,
  emailApiKeyVerify,
} from "../middleware/authMiddleware.js";
import { ses } from "../config/awsConfig.js";

const router = express.Router();

router.post("/send-bulk-emails", emailApiKeyVerify, sendBulkEmails);
router.get("/status", authenticateToken, checkProcessingStatus);
router.post("/reset-status", authenticateToken, resetProcessStatus);
router.post("/update-batch-status", updateBatchStatus);
router.post('/cleanup-suppression-list', async (req, res) => {
  try {
    const suppressedEmails = [];
    let nextToken;
    let allEntries = []; 

    const maxResults = 100; 

    function fetchSuppressionList(params) {
      return new Promise((resolve, reject) => {
        ses.listSuppressedDestinations(params, (err, data) => {
          if (err) {
            console.error('Error fetching suppression list:', err);
            reject(err);
          } else {
            resolve({
              suppressedDestinations: data.SuppressedDestinationSummaries,
              nextToken: data.NextToken
            });
          }
        });
      });
    }

    do {
      const { suppressedDestinations, nextToken: newToken } = await fetchSuppressionList({
        MaxItems: maxResults,
        ...(nextToken && { NextToken: nextToken })
      });

      allEntries = [...allEntries, ...suppressedDestinations];
      nextToken = newToken;
    } while (nextToken);

    const result = await Subscriber.deleteMany({
      where: {
        email: {
          in: allEntries.map(entry => entry.EmailAddress) 
        }
      }
    });

    // Uncomment and adjust the following code if you have a Prisma cleanup log
    // await prisma.cleanupLog.create({
    //   data: {
    //     type: 'SUPPRESSION_LIST_CLEANUP',
    //     emailsRemoved: result.count,
    //     timestamp: new Date(),
    //     details: JSON.stringify({
    //       totalSuppressedEmails: suppressedEmails.length,
    //       emailsRemoved: result.count
    //     })
    //   }
    // });

    res.status(200).json({
      success: true,
      suppressedEmailsCount: allEntries.length,
      removedFromDatabaseCount: result.count
    });

  } catch (error) {
    console.error('Cleanup error:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to process suppression list cleanup' 
    });
  }
});

export default router;
