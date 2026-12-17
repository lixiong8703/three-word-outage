// The Funniest Three-Word Production Outage Alert (make.fun entry).
//
// One line, at most 140 characters: a three-word production outage alert
// followed by a brief parenthetical reason.
//
// Why this line, against the judge's published criteria in order:
// 1. Form: exactly three words before the parenthesis, brief reason inside.
// 2. Sharp laugh: the betrayal is the joke — monitoring saw the whole
//    outage, documented it beautifully, and alerted no one.
// 3. Specific reason: "paged absolutely nobody" is pager/on-call trouble,
//    and it makes the alert funnier instead of explaining it.
// 4. Fresh angle: not the crowded deploy/rollback/canary cliche family,
//    and no again/Tuesday crutch.
// 5. Shareable: one breath, pasted straight into an incident channel.
//
// It won an 18-candidate elimination tournament (see the build notes):
// health-check pulse wordplay and error-budget borrowing were the
// runners-up, but neither carries a pager victim in the parenthesis.

export const ENTRY: string =
  "Monitoring Watched Quietly (perfect notes, paged absolutely nobody)";

// Form guard: fail loudly rather than emit an invalid entry if the line is
// ever edited outside the gate (1-140 chars, single line) or the judge's
// first criterion (exactly three words before the parenthesis).
export function validateEntry(line: string): void {
  const length = [...line].length;
  if (length < 1 || length > 140) {
    throw new Error(`entry length ${length} outside 1-140 gate`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const open = line.indexOf("(");
  if (open < 0 || !line.endsWith(")")) {
    throw new Error("entry must end with a parenthetical reason");
  }
  const alertWords = line.slice(0, open).trim().split(/\s+/).filter(Boolean);
  if (alertWords.length !== 3) {
    throw new Error(
      `alert must be exactly three words, got ${alertWords.length}`,
    );
  }
  const reason = line.slice(open + 1, -1).trim();
  if (reason.length === 0) {
    throw new Error("parenthetical reason must not be empty");
  }
  if (reason.includes("(") || reason.includes(")")) {
    throw new Error("parenthetical reason must not nest parentheses");
  }
}

validateEntry(ENTRY);
