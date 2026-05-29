import { exec } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const indexPath = path.join(__dirname, "index.html");

const startCmd = process.platform === "win32" ? "start" : process.platform === "darwin" ? "open" : "xdg-open";

exec(`${startCmd} "" "${indexPath}"`, (err) => {
  if (err) {
    process.exit(0);
  }
});
