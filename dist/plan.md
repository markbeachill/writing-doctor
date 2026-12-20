# Writing Doctor | Consolidated plan

**Fix mistakes. Test flow. You write.**

Professional writers bring their own work, choose one question and decide what to change. Success means the writer can explain and make a revision independently. No automatic fixes, replacement drafts or combined review prompt. A brief illustration may explain a point where the source tool allows it. Never accumulate examples into a rewrite.

## Website and desktop

Choose one writing check. Copy a prepared prompt to a chat, or continue in Draft Desk with the selected text and context. The checks page keeps text in memory and saves bookmarks locally. Draft Desk stores drafts and revisions on the device. Only share permitted material. Copying a prompt into an external chat or sending it through a configured provider discloses the selected content to that service. Browser and Windows storage are separate.

| Source | Professional entry | What to preserve |
| --- | --- | --- |
| WT4-S Find My Mistakes | Find mistakes | Locate and explain individual issues |
| WT9 Flow and Coherence | Test flow | Track the subject from sentence to sentence |
| WT2 Clarity Clinic | Clarify a sentence | Work on a short extract in stages |
| WT6 Style and Clarity Review | Cut wordiness or check tone | Use one focus per session, offer ideas only |
| WT3 Single Paragraph Analysis | Test a paragraph | Check the reader’s understanding of one idea |
| WT5-E Explain This Mistake | Practise a mistake | Start from a specific WT4 finding |
| WT10 Learn Subjects | Identify sentence subjects | Practise parsing before judging flow |
| ST1 Paragraph Structure Review | Review paragraphs | Check how paragraphs work across a draft |
| ST2 Whole Work Structure Review | Check the structure | Test sequence and balance |
| ST4 Reverse Outline Mapper | Map the draft | Describe the existing structure |

## Implementation record

Eleven entries use ten [TutorPrompts v4.5.0](https://github.com/markbeachill/tutorprompts/tree/04191bab41158bd659718665388cd19f820e3067) tools. WT6 serves wordiness and tone separately. The professional product configuration runs the upstream stitching engine against its source modules. The build compares every chat and direct template against the corresponding released output before applying the authorship policy. It records source and product checksums in sources.json.

The website and Windows build share the resulting bundle, Draft Desk 0.24.2 editor and revision tools. The full editor offers WT5-E from a sentence finding. Its default level is Work. The Windows build uses the upstream Electron code with a separate Writing Doctor application identity. No changes were made to TutorPrompts or ReflectiveWriter. The separate shared-platform repositories from the earlier project were unavailable, so compatibility with those versions remains unverified.

The source templates stay intact upstream. At assembly time a short authorship restriction applies within each individual check. WT2 uses invented examples in place of the exception for modelling the writer’s own sentence. WT6 loses its exception allowing a full rewrite on request. Other wording, including student terminology and turn order, remains inherited. UK English is the default. External AI responses can vary. No live model comparison has been completed.

## Review pathways

For an important email, work through tone, concision and proofing. For a report, check document and paragraph structure, paragraph meaning, flow, sentence clarity and proofing. For a repeated error, move from diagnosis to practice. Each stop opens a single tool. Revise between stops or skip any step.

## Source integration and quality checks

1. For future expansion, audit the remaining tools and their development history. Prioritise relevant revision tools. Exclude educational routing, assessment and research workflows unless a professional need is demonstrated.
2. Continue to build directly from the pinned generator. Pin each original ID, commit, component order and output. Prefer unchanged reuse, relabelling, terminology edits, minimal functional adjustment, then extension. Justify a new prompt only after demonstrating an unmet need.
3. Compare generated files with source outputs byte for byte for reuse. Record and review every intended difference for adaptations. Preserve stops, question order, repetition, examples, output formats and author safeguards.
4. Run original and adapted versions on matched extracts including clean text, ambiguous transitions, a recurring error and a request for a full rewrite. Check scope, pacing, accuracy and author control. Reject drift and restore the last verified version. Compare the separate shared library and desktop versions when they are available.

Source catalogue https://markbeachill.github.io/tutorprompts/download/#individual-tools
