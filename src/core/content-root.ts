import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Next runs from the project root; the standalone package keeps content beside dist/src.
export function contentRoot(moduleUrl: string): string {
  if (process.env.NEXT_RUNTIME === "nodejs") return process.cwd();
  return resolve(dirname(fileURLToPath(moduleUrl)), "../../..");
}
