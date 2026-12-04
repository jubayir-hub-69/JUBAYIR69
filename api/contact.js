/* ==========================================================================
   Optional Vercel Serverless Webhook Relay (/api/contact)
   Forwards portfolio briefs to Discord and/or Telegram when env vars exist:
   - DISCORD_WEBHOOK_URL
   - TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID
   ========================================================================== */

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.statusCode = 405;
    res.setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify({ ok: false, error: "Method not allowed" }));
  }

  try {
    var body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
    if (body._honey) {
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/json");
      return res.end(JSON.stringify({ ok: true }));
    }

    var name = String(body.name || "").trim().slice(0, 120);
    var email = String(body.email || "").trim().slice(0, 160);
    var type = String(body.type || "Project").trim().slice(0, 80);
    var timeline = String(body.timeline || "Flexible").trim().slice(0, 80);
    var message = String(body.message || "").trim().slice(0, 3000);

    if (!name || !email || !message) {
      res.statusCode = 400;
      res.setHeader("Content-Type", "application/json");
      return res.end(JSON.stringify({ ok: false, error: "Missing fields" }));
    }

    var tasks = [];
    var discordUrl = process.env.DISCORD_WEBHOOK_URL;
    var tgToken = process.env.TELEGRAM_BOT_TOKEN;
    var tgChat = process.env.TELEGRAM_CHAT_ID;

    if (discordUrl) {
      tasks.push(
        fetch(discordUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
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
                  { name: "Brief", value: message }
                ],
                timestamp: new Date().toISOString()
              }
            ]
          })
        })
      );
    }

    if (tgToken && tgChat) {
      var tgText =
        "📩 New Portfolio Brief\n\n" +
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Type: " + type + "\n" +
        "Timeline: " + timeline + "\n\n" +
        "Message:\n" + message;

      tasks.push(
        fetch("https://api.telegram.org/bot" + tgToken + "/sendMessage", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: tgChat,
            text: tgText
          })
        })
      );
    }

    if (tasks.length > 0) {
      await Promise.allSettled(tasks);
    }

    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify({ ok: true, relayed: tasks.length }));
  } catch (err) {
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json");
    return res.end(JSON.stringify({ ok: false, error: "Server error" }));
  }
};
