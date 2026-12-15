const config = require("./config");

const settings = {
  botName: config.botName,
  aiEnabled: config.aiEnabled,
  welcomeEnabled: config.welcomeEnabled,
  commandsEnabled: config.commandsEnabled,

  update(key, value) {
    if (!(key in this)) {
      return false;
    }

    this[key] = value;
    return true;
  }
};

module.exports = settings;