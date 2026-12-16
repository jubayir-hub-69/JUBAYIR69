/* ==========================================================================
   Vercel Serverless Contact Delivery Handler (/api/contact)
   Supports any combination of configured environment variables:
   - RESEND_API_KEY (+ optional CONTACT_TO_EMAIL, RESEND_FROM_EMAIL)
   - WEB3FORMS_ACCESS_KEY
   - DISCORD_WEBHOOK_URL
   - TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID
   ========================================================================== */

var DEFAULT_RECIPIENT = "jubayirhaider56@gmail.com";
var MAX_BODY_BYTES = 65536;
var UPSTREAM_TIMEOUT_MS = 8000;

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(payload));
}

function readRawBody(req) {
  return new Promise(function (resolve, reject) {
    var chunks = [];
    var size = 0;
    req.on("data", function (chunk) {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error("PAYLOAD_TOO_LARGE"));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", function () {
      resolve(Buffer.concat(chunks).toString("utf8"));
    });
    req.on("error", reject);
  });
}

async function parseRequestBody(req) {
  if (req.body && typeof req.body === "object" && !Buffer.isBuffer(req.body)) {
    return req.body;
  }

  var raw = typeof req.body === "string"
    ? req.body
    : Buffer.isBuffer(req.body)
    ? req.body.toString("utf8")
    : await readRawBody(req);

  if (!raw || !raw.trim()) return {};

  var contentType = String((req.headers && req.headers["content-type"]) || "").toLowerCase();
  if (contentType.indexOf("application/x-www-form-urlencoded") !== -1) {
    var params = new URLSearchParams(raw);
    return {
      _honey: params.get("_honey") || "",
      name: params.get("name") || "",
      email: params.get("email") || "",
      type: params.get("projectType") || params.get("type") || "",
      timeline: params.get("timeline") || "",
      message: params.get("message") || ""
    };
  }

  return JSON.parse(raw);
}

function cleanLine(val, maxLen) {
  return String(val || "")
    .replace(/[\r\n]+/g, " ")
    .trim()
    .slice(0, maxLen);
}

function cleanMessage(val, maxLen) {
  return String(val || "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, maxLen);
}

function createTimeoutSignal(ms) {
  if (typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function") {
    return AbortSignal.timeout(ms);
  }
  var controller = new AbortController();
  setTimeout(function () {
    controller.abort();
  }, ms);
  return controller.signal;
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendJson(res, 405, { ok: false, error: "Method not allowed" });
  }

  var body;
  try {
    body = await parseRequestBody(req);
  } catch (parseErr) {
    if (parseErr && parseErr.message === "PAYLOAD_TOO_LARGE") {
      return sendJson(res, 413, { ok: false, error: "Payload too large" });
    }
    return sendJson(res, 400, { ok: false, error: "Invalid request payload" });
  }

  if (body && body._honey) {
    return sendJson(res, 200, { ok: true, configured: true, delivered: true, channels: [] });
  }

  var name = cleanLine(body.name, 120);
  var email = cleanLine(body.email, 160);
  var type = cleanLine(body.type || body.projectType || "Project", 80) || "Project";
  var timeline = cleanLine(body.timeline || "Flexible", 80) || "Flexible";
  var message = cleanMessage(body.message, 3000);

  if (!name || !email || !message) {
    return sendJson(res, 400, { ok: false, error: "Please provide name, email, and message." });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return sendJson(res, 400, { ok: false, error: "Please provide a valid email address." });
  }

  var recipient = cleanLine(process.env.CONTACT_TO_EMAIL || DEFAULT_RECIPIENT, 160);
  var resendKey = process.env.RESEND_API_KEY || "";
  var resendFrom = process.env.RESEND_FROM_EMAIL || "Portfolio Brief <onboarding@resend.dev>";
  var web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY || "";
  var discordUrl = process.env.DISCORD_WEBHOOK_URL || "";
  var tgToken = process.env.TELEGRAM_BOT_TOKEN || "";
  var tgChat = process.env.TELEGRAM_CHAT_ID || "";

  var deliveries = [];

  if (resendKey) {
    deliveries.push({
      channel: "email",
      promise: fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + resendKey,
          "Content-Type": "application/json"
        },
        signal: createTimeoutSignal(UPSTREAM_TIMEOUT_MS),
        body: JSON.stringify({
          from: resendFrom,
          to: [recipient],
          reply_to: email,
          subject: "[" + type + "] Portfolio Brief from " + name,
          text:
            "New Portfolio Brief via jubayir69.xyz\n\n" +
            "Name: " + name + "\n" +
            "Email: " + email + "\n" +
            "Project Type: " + type + "\n" +
            "Timeline: " + timeline + "\n\n" +
            "Brief:\n" + message
        })
      }).then(function (r) {
        if (!r.ok) throw new Error("Resend HTTP " + r.status);
        return true;
      })
    });
  }

  if (web3FormsKey) {
    deliveries.push({
      channel: "web3forms",
      promise: fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        signal: createTimeoutSignal(UPSTREAM_TIMEOUT_MS),
        body: JSON.stringify({
          access_key: web3FormsKey,
          subject: "[" + type + "] Portfolio Brief from " + name,
          from_name: name,
          replyto: email,
          name: name,
          email: email,
          project_type: type,
          timeline: timeline,
          message: message
        })
      })
        .then(function (r) {
          return r.json().then(function (data) {
            if (!r.ok || !data || !data.success) {
              throw new Error("Web3Forms HTTP " + r.status);
            }
            return true;
          });
        })
    });
  }

  if (discordUrl) {
    deliveries.push({
      channel: "discord",
      promise: fetch(discordUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: createTimeoutSignal(UPSTREAM_TIMEOUT_MS),
        body: JSON.stringify({
          username: "Portfolio Brief",
          embeds: [
            {
              title: "New Project Brief — " + type,
              color: 9133302,
              fields: [
                { name: "Name", value: name, inline: true },
                { name: "Email", value: email, inline: true },
                { name: "Timeline", value: timeline, inline: true },
                { name: "Brief", value: message.slice(0, 1024) }
              ],
              timestamp: new Date().toISOString()
            }
          ]
        })
      }).then(function (r) {
        if (!r.ok) throw new Error("Discord HTTP " + r.status);
        return true;
      })
    });
  }

  if (tgToken && tgChat) {
    var tgText =
      "New Portfolio Brief (jubayir69.xyz)\n\n" +
      "Name: " + name + "\n" +
      "Email: " + email + "\n" +
      "Type: " + type + "\n" +
      "Timeline: " + timeline + "\n\n" +
      "Message:\n" + message;

    deliveries.push({
      channel: "telegram",
      promise: fetch("https://api.telegram.org/bot" + tgToken + "/sendMessage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: createTimeoutSignal(UPSTREAM_TIMEOUT_MS),
        body: JSON.stringify({
          chat_id: tgChat,
          text: tgText
        })
      }).then(function (r) {
        if (!r.ok) throw new Error("Telegram HTTP " + r.status);
        return true;
      })
    });
  }

  if (deliveries.length === 0) {
    return sendJson(res, 200, {
      ok: false,
      configured: false,
      delivered: false,
      channels: [],
      reason: "no_channel_configured"
    });
  }

  var results = await Promise.allSettled(
    deliveries.map(function (d) {
      return d.promise;
    })
  );

  var succeeded = [];
  var failed = [];
  results.forEach(function (result, idx) {
    var channelName = deliveries[idx].channel;
    if (result.status === "fulfilled") {
      succeeded.push(channelName);
    } else {
      failed.push(channelName);
      console.error("[api/contact] Channel failed:", channelName, result.reason && result.reason.message);
    }
  });

  if (succeeded.length === 0) {
    return sendJson(res, 502, {
      ok: false,
      configured: true,
      delivered: false,
      channels: [],
      failed: failed,
      error: "Upstream delivery failed"
    });
  }

  return sendJson(res, 200, {
    ok: true,
    configured: true,
    delivered: true,
    channels: succeeded
  });
};
