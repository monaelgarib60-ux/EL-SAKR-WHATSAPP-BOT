const { askAI } = require("./ai");
const { handleCommand } = require("./commands");

async function processMessage(message) {
  if (!message || typeof message !== "string") {
    return "من فضلك ابعت رسالة صحيحة.";
  }

  const text = message.trim();

  if (!text) {
    return null;
  }

  const commandReply = handleCommand(text);

  if (commandReply) {
    return commandReply;
  }

  return await askAI(text);
}

module.exports = { processMessage };