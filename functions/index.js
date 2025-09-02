const functions = require("firebase-functions");
const axios = require("axios");

exports.sseFunction = functions.https.onRequest((req, res) => {
  // Set headers for SSE
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  // Keep the connection open
  res.flushHeaders();

  // Send events at intervals (simulating events for this example)
  const eventInterval = setInterval(() => {
    const eventData = JSON.stringify({
      message: "New event at " + new Date().toISOString(),
    });
    res.write(`data: ${eventData}\n\n`);

    // Optionally send the event to a webhook
    axios
      .post(
        "https://webhook.site/a6912f6e-be06-4327-8c0c-77f5df1454ca",
        eventData
      )
      .then(() => console.log("Webhook event sent"))
      .catch((error) => console.error("Error sending webhook event:", error));
  }, 5000); // Send event every 5 seconds

  // Stop after 1 minute
  setTimeout(() => {
    clearInterval(eventInterval);
    res.end(); // Close the SSE stream
  }, 60000); // 60 seconds
});
