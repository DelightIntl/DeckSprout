import { checkDeck } from "@deck60/engine";
import { facts, getDecks, getFormat } from "../src/index";

const f = getFormat();
console.log(`Legal marks: ${f.legalMarks.join(", ")}${f.upcoming ? `; next rotation ${f.upcoming.effective}` : ""}`);
if (f.disagreements.length) console.warn(`WARNING: calendar and card data disagree on marks: ${f.disagreements.join(", ")}`);
let bad = 0;
for (const d of getDecks()) {
  const issues = checkDeck(d.entries, facts);
  if (issues.length) {
    bad++;
    console.log(`${d.name}: ${issues.map((i) => i.message).join(" | ")}`);
  }
}
console.log(`${getDecks().length - bad}/${getDecks().length} decks pass`);
