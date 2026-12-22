/* Draft Desk: practice drafts (after ChordMusic's Songbook).

   Made-up pieces of student writing, written for Draft Desk, with the kinds of problem
   students really have: grammar and punctuation slips, writing that describes instead of
   analysing, a muddled structure, wordy style. A student can try each tutor tool on one
   safely, without sending their own assessed work, and a teacher can show how a tool works.
   The same drafts make the UI review and the reply test kit repeatable
   (tools/reply-test-kit, `--student practice:<id>`).

   Rules for a practice draft:
   - Made up for Draft Desk. No real student's work, no real people, no invented references
     or quotations presented as real (a draft may say "one study" vaguely: that is one of its
     weaknesses).
   - UK English, apart from the mistakes that are there on purpose.
   - `lookFor` says what a good tutor should notice. It is for the student to check the
     tutor against afterwards, and for testers. It is never sent to the tutor.
   - Its title starts "Practice:", so it is never mistaken for the student's own work, and
     the AI-use record says it is a practice draft.

   Pure: no DOM. Used by app.js, tested by src/draft-desk/test-core.mjs. */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.DraftDeskPractice = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const PRACTICE_PROJECT = "Practice drafts";

  const DRAFTS = [
  {
    "id": "project",
    "title": "Practice: Project update",
    "level": "work",
    "subject": "Operations",
    "taskType": "Email",
    "brief": "Update a client on a delivery.",
    "kind": "Find my mistakes",
    "about": "A short email with agreement and punctuation problems.",
    "tools": [
      "WT4-S",
      "WT9"
    ],
    "lookFor": [
      "The subject and verb in the opening sentence.",
      "The apostrophe in Fridays."
    ],
    "text": "The revised dates is now in the calendar. We will confirm the delivery after Fridays meeting. Please tell us if the new time works for you."
  }
];

  const byId = (id) => DRAFTS.find((d) => d.id === id) || null;

  /* The new draft's fields from a practice draft. Never includes lookFor: that is only
     shown to the student. */
  function draftFields(id) {
    const d = byId(id);
    if (!d) return null;
    return {
      title: d.title,
      text: d.text,
      project: PRACTICE_PROJECT,
      practice: d.id,
      options: { level: d.level, subject: d.subject, taskType: d.taskType, brief: d.brief },
    };
  }

  // The tool to start with: the first of the draft's tools that Draft Desk has.
  function firstTool(id, codes) {
    const d = byId(id);
    if (!d) return "";
    const have = new Set(codes || []);
    return d.tools.find((c) => have.has(c)) || "";
  }

  return { DRAFTS, PRACTICE_PROJECT, byId, draftFields, firstTool };
});
