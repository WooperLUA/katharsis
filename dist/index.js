import { readFileSync, writeFileSync } from "fs";
import { transformJSF } from "./converter.js";
const inputFile = process.argv[2];
const outputFile = process.argv[3] || "kat-" + inputFile;
if (!inputFile) {
    console.error("Usage: katharsis <input.xhtml> [output.html]");
    process.exit(1);
}
const input = readFileSync(inputFile, "utf-8");
const output = transformJSF(input);
writeFileSync(outputFile, output);
console.log(`[Katharsis] converted → ${outputFile}`);
