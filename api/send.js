export default async function handler(req, res) {
  try {
    const { type } = req.query;

    const isMorning = type === "morning";

    const morningMessages = [
      "☀️ 早安！今天也要元气满满哦~",
      "🌅 新的一天，新的开始！早安~",
      "🍳 太阳晒屁股啦，快起床！",
      "💪 早起的鸟儿有虫吃，加油！",
      "🌸 早上好呀，今天天气不错哦~",
    ];

    const eveningMessages = [
      "🌙 晚安啦，辛苦了一天~",
      "😴 早点休息，明天继续发光！",
      "⭐ 晚安，做个好梦~",
      "🛏️ 放下手机，该睡了！",
      "🌌 一天结束，明天会更好~",
    ];

    const messages = isMorning ? morningMessages : eveningMessages;
    const title = isMorning ? "早安 ☀️" : "晚安 🌙";
    const desp = messages[Math.floor(Math.random() * messages.length)];
    const timeStr = new Date().toLocaleString("zh-CN", { timeZone: "Asia/Shanghai" });

    const url = `https://sctapi.ftqq.com/${process.env.SENDKEY}.send`;

    const resp = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, desp: `${desp}\n\n⏰ ${timeStr}` }),
    });

    const result = await resp.json();

    return res.json({ ok: true, type, title, desp, result });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
}
