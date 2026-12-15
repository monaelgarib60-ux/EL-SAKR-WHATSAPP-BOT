const { processMessage } = require("./bot");

async function testBot() {
  console.log("🦅 EL SAKR BOT TEST");

  const tests = [
    "/help",
    "/info",
    "/ping"
  ];

  for (const message of tests) {
    console.log("\nUser:", message);

    const reply = await processMessage(message);

    console.log("Bot:", reply);
  }
}

testBot();