import { writeFileSync, mkdirSync } from "node:fs";

const LINE: string =
  `Restart required to install updates. You have 40 unsaved tabs, one unsaved document, and zero seconds left to pretend the 'Remind me later' button was a real choice.`;
const OUTPUT_DIR: string = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

mkdirSync(OUTPUT_DIR, { recursive: true }); // ensure the grader output folder exists
writeFileSync(OUTPUT_FILE, `${LINE}\n`, "utf8");
