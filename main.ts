// The Houseplant's Complaint, One Line — writes the complaint to the output dir
import { mkdirSync, writeFileSync } from "node:fs";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
const complaint = "Day 7, no water. I have seen things. Even the cactus is judging you now.";
writeFileSync(`${targetDir}/entry.txt`, complaint + "\n");
