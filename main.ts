// Writes the entry for the MAKE FUN competition to the required output path.
const fs = process.getBuiltinModule("node:fs") as typeof import("node:fs");
const path = process.getBuiltinModule("node:path") as typeof import("node:path");

const MAX_LENGTH: number = 200;
const ENTRY: string = "I'm giving you 'meets expectations' because I'm still alive, but one more week of forgotten watering and I'm taking this yellow leaf to HR.";

const entryLength: number = [...ENTRY].length;
if (entryLength === 0 || entryLength > MAX_LENGTH) {
  throw new Error(`Entry must contain between 1 and ${MAX_LENGTH} characters.`);
}

const outputPath: string =
  process.platform === "win32" ? "C:\\output\\entry.txt" : "/output/entry.txt";

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, ENTRY, "utf8");
