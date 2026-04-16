import { readFileSync, writeFileSync } from "fs";
import { clean_JSF } from "./src/main.js";
import { join, dirname, basename, extname } from "path";

const inputFile = process.argv[2];

if (!inputFile) {
    console.error("Usage: katharsis <input.xhtml> [output.xhtml]");
    process.exit(1);
}

const dir = dirname(inputFile);
const name = basename(inputFile, extname(inputFile));
const outputFile = process.argv[3] || join(dir, `kat-${name}.xhtml`);

const input = readFileSync(inputFile, "utf-8");
const output = clean_JSF(input);

writeFileSync(outputFile, output);

console.log(`[Katharsis] converted → ${outputFile}`);