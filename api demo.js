module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({
      ok: false,
      message: "Method not allowed"
    });
  }

  try {
    const { name, message } = req.body || {};

    if (
      typeof name !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !message.trim()
    ) {
      return res.status(400).json({
        ok: false,
        message: "Name and message are required"
      });
    }

    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.CHAT_ID;

    if (!botToken || !chatId) {
      return res.status(500).json({
        ok: false,
        message: "Telegram settings are missing"
      });
    }

    const text =
      "OKPAY Demo Message\n" +
      "Name: " + name.trim().slice(0, 100) + "\n" +
      "Message: " + message.trim().slice(0, 500);

    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: text
        })
      }
    );

    const result = await telegramResponse.json();

    if (!telegramResponse.ok || !result.ok) {
      return res.status(502).json({
        ok: false,
        message: "Telegram message could not be sent"
      });
    }

    return res.status(200).json({
      ok: true,
      message: "Demo message sent to Telegram"
    });

  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: "Server error"
    });
  }
};
