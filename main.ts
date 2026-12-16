import { mkdirSync, writeFileSync } from "node:fs";

const steps = [
  "1. Take the pot off the heat; ladle out and save half the broth.",
  "2. Add equal unsalted water or stock, plus 2 diced potatoes and 1 chopped carrot; simmer 15 minutes until tender.",
  "3. Taste: if still harsh, swap 1 more cup of broth for unsalted liquid; do not rely on salt-removing tricks.",
  "4. Stir in 1 teaspoon lemon juice or vinegar and 1 tablespoon olive oil or butter; add a pinch of sugar only if sharp.",
  "5. Serve over unsalted rice or bread; freeze the saved broth to season future unsalted batches.",
];

const principle =
  "Principle: dilution and unsalted bulk truly lower salt per bite; acid and fat only rebalance perception.";

const entry = [...steps, principle].join("\n");

const outputDir = "/output";
const outputFile = `${outputDir}/entry.txt`;
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, entry + "\n", "utf8");
console.log(entry);
