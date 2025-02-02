const AWS = require('aws-sdk');

function fetchSuppressionList({ region = 'us-east-1', maxResults = 100, nextToken = null }) {
  // Initialize the SES client
  const ses = new AWS.SES({ region });

  // Create the parameters
  const params = {
    MaxItems: maxResults,
    ...(nextToken && { NextToken: nextToken })
  };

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

// Function to get all suppressed entries
async function getAllSuppressionEntries() {
  let allEntries = [];
  let nextToken = null;

  do {
    const { suppressedDestinations, nextToken: newToken } = await fetchSuppressionList({
      maxResults: 100,
      nextToken
    });
    
    allEntries = [...allEntries, ...suppressedDestinations];
    nextToken = newToken;
  } while (nextToken);

  return allEntries;
}

// Usage example:
// fetchSuppressionList({ region: 'us-west-2' })
//   .then(result => console.log(result))
//   .catch(error => console.error(error));

// Get all entries:
// getAllSuppressionEntries()
//   .then(entries => console.log(entries))
//   .catch(error => console.error(error));
