import { chmodSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TextDecoder } from "node:util";

function reportFailure(error) {
  const detail = error instanceof Error ? error.message : String(error);
  process.stderr.write(`Unable to output forecast: ${detail}\n`);
  process.exitCode = 1;
}

process.stdout.on("error", reportFailure);

try {
  const source = readFileSync(new URL("./forecast.txt", import.meta.url));
  const text = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(source);
  if (!text.endsWith("\n")) {
    throw new Error("forecast.txt must end with exactly one LF.");
  }
  const forecast = text.slice(0, -1);
  const characters = Array.from(forecast).length;

  if (forecast.trim().length === 0) {
    throw new Error("forecast.txt must contain a nonempty forecast.");
  }
  if (/[\p{Cc}\p{Zl}\p{Zp}]/u.test(forecast)) {
    throw new Error("forecast.txt must be one line with no embedded control or line-separator characters and exactly one final LF.");
  }
  if (characters > 280) {
    throw new Error(`forecast.txt contains ${characters} Unicode code points; the limit is 280.`);
  }

  const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR;
  if (outputDirectory !== undefined) {
    if (outputDirectory.length === 0 || !statSync(outputDirectory).isDirectory()) {
      throw new Error("MAKEFUN_OUTPUT_DIR must name an existing output directory.");
    }
    const outputFile = join(outputDirectory, "entry.txt");
    writeFileSync(outputFile, source, { mode: 0o644 });
    chmodSync(outputFile, 0o644);
  }

  process.stdout.write(source);
} catch (error) {
  reportFailure(error);
}
