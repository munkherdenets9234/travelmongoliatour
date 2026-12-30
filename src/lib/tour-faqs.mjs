// Which questions and answers a tour page shows. Plain ESM so `node --test`
// can run it without a build step.

export const GENERAL_FAQ_SLOTS = 6

// Trimmed items that have both a question and an answer.
function complete(items) {
  return (items ?? [])
    .map((i) => ({ question: (i?.question ?? '').trim(), answer: (i?.answer ?? '').trim() }))
    .filter((i) => i.question && i.answer)
}

// The general questions (the same on every tour) first, then the tour's own.
export function tourFaqs(general, own) {
  return [...complete((general ?? []).slice(0, GENERAL_FAQ_SLOTS)), ...complete(own)]
}
