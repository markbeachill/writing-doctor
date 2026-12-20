/* Draft Desk: the paste box (after ChordMusic's website paste box).

   On the Draft Desk intro page (and the toolkit's home page) a student pastes a paragraph,
   chooses what they want help with and presses Open in Draft Desk. The page keeps the text
   in this browser tab's session storage (sessionStorage, which the browser clears when the
   tab closes) and opens app.html#start. Draft Desk takes it once, makes a new draft with the
   text as v0 and opens Ask tutor with that tool chosen. Nothing is sent anywhere: both pages
   are on this site and the text never leaves the browser.

   #practice opens New draft at the practice drafts instead.

   Pure apart from the small `give` and `take` helpers, which are passed the storage to use.
   Tested by src/draft-desk/test-core.mjs (the tool codes must be Draft Desk tools). */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.DraftDeskHandoff = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const KEY = "writingDoctor.handoff";
  const MAX_CHARS = 30000;
  // A handoff older than this is ignored (the student came back to Draft Desk much later).
  const MAX_AGE_MS = 30 * 60 * 1000;

  // What the student can ask for, in plain words, and the Draft Desk tool for each.
  const CHOICES = [
    { tool: "WT4-S", label: "Find my mistakes, sentence by sentence (grammar, spelling, punctuation)" },
    { tool: "WT3", label: "Does my paragraph get its idea across?" },
    { tool: "WT2", label: "Make a sentence or paragraph clearer, step by step" },
    { tool: "WT6", label: "My style: tone, wordiness, readability" },
    { tool: "WT9", label: "Does it flow from one sentence to the next?" },
    { tool: "ST2", label: "The structure of a whole piece" },
  ];
  const TOOLS = new Set(["WT4-S", "WT9", "WT2", "WT3", "WT6", "WT10", "ST1", "ST2", "ST4"]);

  /* The handoff for this text and tool, or an error in plain words. */
  function make(text, tool, now) {
    const t = String(text || "").replace(/\r\n?/g, "\n").trim();
    if (!/[\p{L}\d]/u.test(t)) return { error: "Paste a paragraph of your writing first." };
    if (t.length > MAX_CHARS) return { error: "That is very long for the paste box. Open Draft Desk and start a new draft with it instead." };
    return { text: t, tool: TOOLS.has(tool) ? tool : CHOICES[0].tool, time: Number(now) || Date.now() };
  }

  /* A handoff read back from storage, checked again; null if missing, broken or too old. */
  function read(raw, now) {
    let h;
    try {
      h = typeof raw === "string" ? JSON.parse(raw) : raw;
    } catch (e) {
      return null;
    }
    if (!h || typeof h !== "object") return null;
    const age = (Number(now) || Date.now()) - Number(h.time);
    if (!(age >= 0 && age <= MAX_AGE_MS)) return null;
    const ok = make(h.text, h.tool, h.time);
    return ok.error ? null : {...ok, focus: String(h.focus || ""), audience: String(h.audience || "")};
  }

  // A title from the first words: "Pasted: Students need quiet places to work …".
  function titleFor(text) {
    const words = String(text || "").replace(/[#>*_`]/g, " ").trim().split(/\s+/).filter(Boolean);
    const first = words.slice(0, 7).join(" ");
    return "Pasted: " + (first || "my writing") + (words.length > 7 ? " …" : "");
  }

  function give(storage, text, tool, now) {
    const h = make(text, tool, now);
    if (h.error) return h;
    storage.setItem(KEY, JSON.stringify(h));
    return h;
  }

  // Take the handoff once: it is removed whether or not it was usable.
  function take(storage, now) {
    let raw = null;
    try {
      raw = storage.getItem(KEY);
      storage.removeItem(KEY);
    } catch (e) {
      return null;
    }
    return raw ? read(raw, now) : null;
  }

  return { KEY, MAX_CHARS, MAX_AGE_MS, CHOICES, make, read, titleFor, give, take };
});
