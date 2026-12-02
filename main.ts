// Houseplant complaint: one thirsty text to the owner, written for the judge.
import { mkdirSync as ensureDir, writeFileSync as putFile } from "node:fs";

const complaint = "Day 7, no water. I have seen things. Even the cactus is judging you now.";
const targetDir = "/output";

ensureDir(targetDir, { recursive: true });
putFile(targetDir + "/entry.txt", complaint, "utf8");
console.log("complaint written:", complaint);
