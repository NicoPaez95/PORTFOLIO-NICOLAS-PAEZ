#!/usr/bin/env node
const { execSync } = require("child_process");
const chalk = require("chalk");

function runCmd(title, cmd) {
  console.log(chalk.bgBlue.white.bold(`\n📌 ${title} \n`));
  try {
    execSync(cmd, { stdio: "inherit" });
  } catch {
    console.log(chalk.red(`❌ Error o advertencias en: ${title}`));
  }
}

// 1. Revisar imports y variables no usadas
runCmd("1️⃣ ESLint (variables e imports no usados)", "npx eslint . --ext .js,.jsx,.ts,.tsx");

// 2. Revisar exports y archivos muertos
runCmd("2️⃣ Knip (exports y archivos no referenciados)", "npx knip");

// 3. Revisar dependencias no utilizadas
runCmd("3️⃣ Depcheck (dependencias no utilizadas)", "npx depcheck");

// 4. Revisar archivos no importados
runCmd("4️⃣ Unimported (archivos que no se usan en el proyecto)", "npx unimported");
