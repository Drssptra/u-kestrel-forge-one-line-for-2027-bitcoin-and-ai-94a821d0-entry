// One Line for 2027: Bitcoin and AI
//
// The call: agents are natural micropayers. They buy API calls, data and
// compute in tiny, frequent amounts, and Lightning sats fit that better
// than cards or stablecoin accounts with minimums and KYC per wallet.
// A 5-sat API call cannot bear card fees or per-wallet KYC, so by
// end-2027 most sub-1,000-sat Lightning payments should be machine-
// made. But flow is not stock: agents sweep profits to their owners
// and keep only working balances, holding almost no
// BTC as a treasury asset -- under 0.1% of supply. Both halves are
// checkable at the end of 2027, and either failing proves the line wrong.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "By end-2027, AI agents will make over half of Lightning payments under 1,000 sats, buying data and compute, yet hold under 0.1% of all BTC: they will rent sats, not hoard them.";

if (line.length > 200) {
  throw new Error(`entry is ${line.length} characters, over the 200 limit`);
}

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // /output may already exist or be provided by the harness.
}
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
