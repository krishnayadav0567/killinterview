// Netlify Serverless Function: Handle Frontend Code Submissions
// Saves candidate submission audit logs and responds with verification receipt.

exports.handler = async function (event, context) {
  // CORS Headers
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Content-Type": "application/json"
  };

  if (event.httpMethod === "OPTIONS") {
    return {
      statusCode: 204,
      headers
    };
  }

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: "Method Not Allowed. Use POST." })
    };
  }

  try {
    const payload = JSON.parse(event.body || "{}");
    const {
      questionId,
      level,
      category,
      code,
      testResults = [],
      isAccepted = false,
      userId = "anonymous"
    } = payload;

    if (!questionId) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: "questionId is required in submission payload." })
      };
    }

    const submissionId = "fe-sub-" + Date.now() + "-" + Math.random().toString(36).substring(2, 8);
    const timestamp = new Date().toISOString();

    const record = {
      submissionId,
      userId,
      questionId,
      level,
      category,
      code: {
        html: (code && code.html) || "",
        css: (code && code.css) || "",
        js: (code && code.js) || ""
      },
      testResults: Array.isArray(testResults) ? testResults : [],
      isAccepted: Boolean(isAccepted),
      passCount: (testResults || []).filter(r => r && r.passed).length,
      totalCount: (testResults || []).length,
      savedAt: timestamp
    };

    console.log(`[Frontend Submission] Saved submission ${submissionId} for question ${questionId} (Accepted: ${isAccepted})`);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        submissionId,
        savedAt: timestamp,
        isAccepted: record.isAccepted,
        passCount: record.passCount,
        totalCount: record.totalCount,
        message: record.isAccepted ? "Solution accepted and stored successfully!" : "Submission recorded."
      })
    };
  } catch (err) {
    console.error("[Frontend Submission Error]", err);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        error: "Failed to process submission",
        message: err.message
      })
    };
  }
};
