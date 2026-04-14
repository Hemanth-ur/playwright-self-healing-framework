const chalk = require("chalk");

const logger = {
  step: (msg) => console.log(chalk.blue(`🔷 STEP: ${msg}`)),

  success: (msg) => console.log(chalk.green(`✅ ${msg}`)),

  warn: (msg) => console.warn(chalk.yellow(`⚠️  ${msg}`)),

  error: (msg) => console.error(chalk.red(`❌ ${msg}`)),

  info: (msg) => console.log(chalk.cyan(`ℹ️ ${msg}`)),

  heal: (msg) => console.log(chalk.magenta(`🧠 HEALED: ${msg}`)),

  store: (msg) => console.log(chalk.gray(`💾 ${msg}`)),
};

module.exports = logger;