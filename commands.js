const commands = {
  "/help": () => `
🦅 EL SAKR BOT

الأوامر المتاحة:

/help - المساعدة
/info - معلومات البوت
/ping - اختبار البوت
/ai - سؤال الذكاء الاصطناعي
`,

  "/info": () => `
🤖 EL SAKR BOT
الإصدار: 1.0.0
الحالة: قيد التطوير
الذكاء الاصطناعي: قيد التجهيز
`,

  "/ping": () => "🟢 البوت يعمل بنجاح!"
};

function handleCommand(message) {
  const command = message.trim().split(/\s+/)[0].toLowerCase();

  if (commands[command]) {
    return commands[command]();
  }

  return null;
}

module.exports = { handleCommand };