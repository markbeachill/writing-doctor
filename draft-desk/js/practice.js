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
