// It Works on My Machine: One Line Excuse — entry program (Node 22, stdlib only).
//
// The gate: /output/entry.txt must be UTF-8 text of 1-200 characters,
// exactly one line. The judge wants the excuse that comes right after
// "it works on my machine": funny in one read, naming the exact thing
// that differed, ideally the exact hour it broke or the person watching.
//
// Candidates drafted and weighed in-session:
//  1. "— because my laptop is the only place where .env.local, a 2023
//     node_modules, and my dignity were all still present at 2:47 a.m."
//     (good triple, but the joke is the list, not a confession)
//  2. "— apparently 'localhost' is not a deployment strategy, and the CEO
//     learned that live at 9:03 when he clicked Pay twice."
//     (specific, but "localhost is not a deployment strategy" is a known gag)
//  3. "— it was running Tuesday's build from Chrome's cache, so my laptop
//     demoed a ghost while prod met today's code at 3 a.m."
//     (cache ghosts are well-trodden; "demoed a ghost" nearly saved it)
//  4. "…my timezone was UTC+7, prod was UTC, and the cron job celebrated
//     New Year seven hours early in front of finance."
//     (timezone is named in the brief, so the field will be full of these)
//  5. "— because on my machine the database had exactly one user, me,
//     named 'test', password 'test', and he never double-clicked."
//     (relatable, but the punchline arrives late and soft)
//  6. "…the missing env var lived in my shell history, not the repo; prod
//     has neither my shell history nor my shame."
//     (dry and true; shame line is funny but nobody is watching it break)
//  7. "— my laptop still had the old API key in Keychain from March, so it
//     authenticated to a service we deleted in June."
//     (specific months help; still reads like a postmortem, not an excuse)
//  8. "…it worked until someone who wasn't me, on a screen that wasn't
//     1512px wide, in a timezone that wasn't mine, touched it."
//     (nice rhythm, three specifics, but no single damning detail)
//  9. "— localhost forgave the CORS error, the mixed-case filename, and
//     4GB of cached node_modules; prod forgave none of them, at 9:01,
//     on the investor call."
//     (strong, but three sins dilute the one confession)
// 10. "…because my machine and I have an understanding: I don't clear its
//     cache, it doesn't tell anyone the demo data was hardcoded."
//     (charming, yet it is a cover-up joke more than a prod failure)
// 11. "— the bug only appears when the cache is cold, the user is real,
//     and my manager is screensharing; all three happened at 10:15."
//     (clean rule-of-three; "cache is cold" is generic)
// 12. "…my laptop was en-US, prod was de-DE, so '1.000' became a thousand
//     times more expensive in front of accounting."
//     (clever locale detail, but needs a beat of thought — one-read rule)
// 13. "— it passed because my test database had been hand-fed for six
//     months; prod's was born that morning and knew nothing."
//     (lovely image, slower laugh)
// 14. "…apparently the feature depended on final_v2_REAL.json sitting on
//     my Desktop, which prod declined to recognise as infrastructure."
//     (very specific confession; runner-up — no hour, no witness)
// 15. "— on my machine I was admin, the clock was wrong, and nobody had
//     ever clicked 'Forgot password' twice in 40 milliseconds."
//     (specific numbers, but it is three excuses wearing a trench coat)
// 16. "— my laptop had FEATURE_FLAG=please in an uncommitted .env, so the
//     CEO watched prod read the repo instead of my intentions."
//     (winner shape: one exact undocumented env var, a named witness,
//     and the twist — prod read the repo, not my intentions — lands last)
//     Revision after re-reading the judge brief: criterion 4 rewards the
//     exact hour it broke, so the final line pins the demo to 9:03 and
//     swaps the comma for a semicolon so the witness clause hits harder.
//     "please" stays lowercase — a flag begging is funnier than one shouting.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "— my laptop had FEATURE_FLAG=please in an uncommitted .env; at 9:03 the CEO watched prod read the repo instead of my intentions.";

// The sealed scorer only accepts 1-200 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank or whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r") || line.includes("\t")) {
    throw new Error("entry line must be exactly one line (no newline or tab)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${outDir}/entry.txt (${LINE.length} chars)`);
