import { cp, mkdir } from "node:fs/promises";
import { fileURLToPath, URL } from "node:url";

const source = fileURLToPath(new URL("../content/engineering-rulebook/", import.meta.url));
const destination = fileURLToPath(new URL("../dist/content/engineering-rulebook/", import.meta.url));
await mkdir(destination, { recursive: true });
await cp(source, destination, { recursive: true });
