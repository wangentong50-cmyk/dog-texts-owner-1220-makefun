// A field report from the dog: one squirrel standoff, one chewed shoe,
// zero remorse that survives cross-examination.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const report = {
  alert: "URGENT: the squirrel is back",
  effort: "my 40 minutes of window barking changed nothing",
  confession: "Also I ate your left shoe",
  defense: "it smelled like outside",
};

const text =
  `${report.alert} and ${report.effort}. ` +
  `${report.confession}. In my defense, ${report.defense}.`;

// Dog-priorities audit: under the 160-char gate, and the text only counts
// as a dog text if the squirrel, the barking and the shoe all show up.
function auditDogPriorities(message: string): void {
  if (message.length > 160)
    throw new Error(`text is ${message.length} chars, gate allows at most 160`);
  for (const concern of ["squirrel", "barking", "shoe"]) {
    if (!message.toLowerCase().includes(concern))
      throw new Error(`a real dog text cannot omit the ${concern}`);
  }
}
auditDogPriorities(text);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, text + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(out, 0o644);
console.log(text);
