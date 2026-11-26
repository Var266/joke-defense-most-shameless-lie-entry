import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_TEXT = "I read every word of the terms and conditions.";
const MIN_LENGTH = 1;
const MAX_LENGTH = 88;

if (ENTRY_TEXT.length < MIN_LENGTH || ENTRY_TEXT.length > MAX_LENGTH) {
  throw new Error(`Entry length ${ENTRY_TEXT.length} outside ${MIN_LENGTH}-${MAX_LENGTH}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY_TEXT, "utf8");
