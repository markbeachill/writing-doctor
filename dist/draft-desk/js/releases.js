// Draft Desk releases are independent of the toolkit and tutor prompt versions.
// Add new entries at the top. The same notes appear on the website and in Settings.
// Rules (after ChordMusic's changelog; src/draft-desk/test-release.mjs checks them):
// - every release has an entry, and the top one is desktop/package.json's version;
// - headline: what's new in plain words for students, under 80 characters, not a list of
//   code changes. A release of only fixes and small changes is minor: true, with a headline
//   that starts "Minor updates:" (for example "Minor updates: fixes and small changes"),
//   and is shown greyed;
// - date: "14 December 2026"; changes: one line each, saying what the student can now do.
window.DraftDeskReleases = [
  {
    version: "0.24.2", tag: "desktop-v0.24.2", date: "19 December 2026", minor: true,
    headline: "Minor updates: conversations stay readable in a small window",
    changes: [
      "A conversation keeps room for its messages in a short or narrow window. The reply box scrolls instead, and the draft no longer covers the messages.",
    ],
  },
  {
    version: "0.24.1", tag: "desktop-v0.24.1", date: "19 December 2026", minor: true,
    headline: "Minor updates: one feedback entry per conversation",
    changes: [
      "Choose Conversation in a feedback heading to see every exchange from that request. Follow-up replies no longer inflate the feedback count.",
      "In the desktop app, switch libraries using the Library link on All drafts.",
    ],
  },
  {
    version: "0.24.0", tag: "desktop-v0.24.0", date: "19 December 2026",
    headline: "Talk ideas through with the Socratic Tutor and keep separate libraries",
    changes: [
      "Choose Socratic Tutor in Ask tutor to think through a question or your draft, one question at a time. You can send a question or topic without your draft.",
      "Choose Continue conversation on any feedback to carry on the discussion. Return to saved conversations later from Feedback.",
      "Bring a whole conversation from another AI chat into Draft Desk with Import a conversation in Paste reply, then check it before saving.",
      "Back up all drafts now makes a compressed ZIP that Draft Desk checks before offering it. Manage storage shows which drafts take the most space and can back up one project.",
      "In the desktop app, keep separate libraries of drafts, such as one for testing, each in its own folder with its own automatic backups.",
      "If the automatic backup takes too long when you close the desktop app, you can choose to close without it."
    ]
  },
  {
    version: "0.23.0", tag: "desktop-v0.23.0", date: "18 December 2026",
    headline: "Work through sentence corrections directly from Feedback",
    changes: [
      "Open corrections from the tutor reply you want to work on. Each reply remembers your progress, so you can pick up where you left off.",
      "Choose Update draft to use your edited sentence, or Mark as complete to keep the sentence already in your draft.",
      "Choose Back to feedback to return to the same reply and reading position.",
      "Find passage brings the paragraph to the top of the draft and keeps it in view when you switch to Write. If the words have changed or appear more than once, you can check the original text beside the reply.",
      "Choose Feedback only to read replies at full width. Use Customise to adjust the feedback text without changing how your draft looks."
    ]
  },
  {
    version: "0.22.0", tag: "desktop-v0.22.0", date: "18 December 2026",
    headline: "Edit a passage in focus and read several replies together",
    changes: [
      "In Write, select some text or put the cursor in a paragraph. Choose Edit in focus to work on a copy below the original and see how many words you cut or add.",
      "Choose Replace in draft to read your edit in context. You can adjust the font, size, spacing and width while you work.",
      "Feedback shows every reply heading, newest first. Open several replies together or collapse them to scan the previews. Draft Desk remembers which ones you left open.",
      "Read sentence explanations and grammar notes directly in Feedback. Choose Focus on feedback to read at full width, then Show draft to return to your writing."
    ]
  },
  {
    version: "0.21.0", tag: "desktop-v0.21.0", date: "18 December 2026",
    headline: "Write, read feedback and revise in one place",
    changes: [
      "Write has a simpler toolbar. Choose Display to change the layout or Focus to hide the controls.",
      "Feedback lets you find the passage you sent, compare versions and open a reply beside your rewrite.",
      "Revise brings sentences and paragraphs together. Apply one edit at a time or check several together. Skipped edits stay out unless you tick them.",
      "If your paragraph has changed, compare it with your earlier copy before deciding where to use your wording.",
      "Draft Desk waits for your changes to be saved before showing Saved. The next save retries any changes still waiting."
    ]
  },
  {
    version: "0.20.0", tag: "v0.20.0", date: "17 December 2026",
    headline: "Older reviews step aside, and near matches are checked with you",
    changes: [
      "When you have a newer sentence review, an older one says it has been replaced, and its sentences show Cleared (the newer review found no mistake) or Marked again.",
      "You can set an old review aside. It leaves the Review tab but stays under Feedback, in your AI-use record and in the analysis report, and you can bring it back.",
      "If a sentence you corrected is not in your draft word for word any more, Update shows you the most similar sentence and asks before replacing it."
    ]
  },
  {
    version: "0.19.0", tag: "v0.19.0", date: "17 December 2026",
    headline: "A Rewrite tab, and safer corrections when your draft has changed",
    changes: [
      "Rewrite beside now opens its own Rewrite tab, and marks your changes under the box as you type: added words underlined, removed words struck through.",
      "A paragraph rewrite you are working on is never lost when you change that paragraph in your draft. The Rewrite tab shows what changed, so you can keep it in your rewrite.",
      "Update your draft with changes puts in everything waiting, from every sentence review and the Rewrite tab, and the count above it says where each change is.",
      "A marked sentence you have changed in your draft since the review is labelled Changed, and the box shows it as it is now. If the mistake has gone, choose Mark as fixed.",
      "Paste reply picks the prompt that is still waiting for a reply, and checks with you if the reply names a different tool.",
      "Each feedback card and review says when your draft has changed since the version it was about, and roughly by how much."
    ]
  },
  {
    version: "0.18.0", tag: "v0.18.0", date: "17 December 2026",
    headline: "Much more room for your drafts, safer saving and one-file drafts",
    changes: [
      "Draft Desk now keeps your drafts in your browser's (or the app's) larger storage, so long drafts with many versions no longer fill it up. Your work moves across by itself the first time you open this version.",
      "Saving writes only the draft you changed, so it stays quick however many drafts you have.",
      "Settings, Storage and backup shows how much room your drafts take and whether your browser has agreed to keep them.",
      "Back up all drafts now gives one .zip file that also holds a readable copy of each draft, its versions and its AI-use record. Restore a backup still opens older backups.",
      "Draft file (File tab) saves one draft's text, without versions or feedback, to send to a teacher or open on another computer with Open a file.",
      "Earlier copies (Versions tab): Draft Desk keeps a copy of your text every few minutes, the last 20, so you can get back writing lost between versions.",
      "The desktop app's automatic backup is written more safely when OneDrive or antivirus is using the file."
    ]
  },
  {
    version: "0.17.0", tag: "v0.17.0", date: "17 December 2026",
    headline: "Word files open more reliably, with superscript, subscript and pictures",
    changes: [
      "Word files open more reliably, including lists inside lists, footnotes, endnotes and tables.",
      "Superscript and subscript (such as x² or H₂O) stay when you open a Word file or paste from Word or Google Docs, show raised and lowered in the Word-like writing area, and come back in Download for Word.",
      "A picture in a Word file or a paste shows in your draft as [picture], with its description when it has one. Pictures are not sent to the tutor."
    ]
  },
  {
    version: "0.16.0", tag: "v0.16.0", date: "16 December 2026",
    headline: "An analysis report of your draft, and extras that help the tutor remember",
    changes: [
      "Ask the tutor for a short summary at the end of its reply. Draft Desk keeps it under the feedback, where you can change or delete it.",
      "Send a short summary of earlier feedback with your next request, so the tutor knows what you were working on. You see, and can edit, exactly what is sent.",
      "Number your paragraphs in what you send ([P1], [P2] …), so the tutor can say where each point is. Your draft is not changed.",
      "These extras are new and still being tested, so each one is off unless you tick it on the Check options step, and goes back to off after each request.",
      "Make an analysis report of a draft (File or Versions): how it changed, the mistakes found and what you did about them, and the tutor's feedback, on one page you can keep or show your teacher.",
      "When you ask for an example or are stuck, a tool that allows it (such as the Style and Clarity Review) may show one clearly labelled example of wording, then ask you to write your own, as the chat libraries do."
    ]
  },
  {
    version: "0.15.0", tag: "v0.15.0", date: "16 December 2026",
    headline: "Choose your level, from GCSE to university and work",
    changes: [
      "Choose your level from a clearer list with ages: School age 14 to 16 (GCSE), School age 16 to 18 (A level), University, Postgraduate, Work or Writer. The tutor gets a short note on what each level needs.",
      "Set the level new drafts start with in Settings. University is the default, and each draft keeps its own level.",
      "The Style and Clarity Review (WT6) names the habits in your writing and shows them with your own sentences.",
      "Find My Mistakes lists wordy or inflated wording after the real mistakes, and names it once when it runs through the piece."
    ]
  },
  {
    version: "0.14.0", tag: "v0.14.0", date: "15 December 2026",
    headline: "Tables and footnotes, and a Word-like writing area to try",
    changes: [
      "Tables and footnotes stay when you paste from Word, Google Docs or a web page, and when you open a Word file.",
      "Download for Word gives real Word tables and real footnotes.",
      "Try a Word-like writing area (Settings, Screen, Writing area): tables and footnotes show as they look. Plain text is still the default.",
      "The tutor prompts are shorter: each one keeps only the rules for its own kind of review."
    ]
  },
  {
    version: "0.13.0", tag: "v0.13.0", date: "15 December 2026",
    headline: "Thirteen more tutors to ask about your own writing",
    changes: [
      "Ask tutor now offers 19 tools, including argument maps, evidence gaps, concepts, use of reading, counterarguments, a critical opponent, reverse outlines and research proposal checks.",
      "The tool list has a heading for each family: Writing, Structure, Academic Thinking and Research Proposal.",
      "Tools that work best on the whole piece (such as the reverse outline and argument map) suggest the whole piece when you choose them."
    ]
  },
  {
    version: "0.12.0", tag: "v0.12.0", date: "14 December 2026",
    headline: "Hear your draft read aloud, and practise on made-up drafts",
    changes: [
      "Read aloud (on the Draft tab) reads your draft with your computer's own voice and highlights each sentence. Choose the speed and voice, read just one paragraph, or click a sentence to read from there. Nothing is sent.",
      "Practice drafts: start from a made-up essay at GCSE, A level or university level, with the kinds of problem the tools are for, and see what a good tutor should notice.",
      "Paste a paragraph into the box on the Draft Desk page or the toolkit's home page, choose what you want help with, and Draft Desk opens with it ready to ask the tutor.",
      "Right-click a paragraph and choose Read this paragraph aloud."
    ]
  },
  {
    version: "0.11.0", tag: "v0.11.0", date: "14 December 2026",
    headline: "Settings as a full page, and save comparisons and your AI record",
    changes: [
      "Settings opens as a full page: its sections are listed on the left, Close stays at the top, and Top takes you back to the start.",
      "About Draft Desk is at the foot of the Settings list, and still in the Help menu.",
      "Back up all drafts and Restore a backup are at the top of the Drafts page.",
      "Save a comparison of two versions as a web page that opens in any browser and prints well.",
      "View record shows your AI-use record in Draft Desk, with Print, Download .md and Save as a web page.",
      "When you correct a sentence or rewrite a paragraph, your original is above the box, so you read it first and then write."
    ]
  },
  {
    version: "0.10.0", tag: "v0.10.0", date: "14 December 2026",
    headline: "A Review tab, projects, and sorting on the Drafts page",
    changes: [
      "Sentence reviews and paragraph rewriting open in their own Review tab, with Overview, Sentences and Paragraphs listed down the left.",
      "Big Previous and Next buttons (or Alt+Left and Alt+Right) move between sentences and paragraphs.",
      "Rewrite beside opens the paragraph you are in, one at a time in a big box, and says which review's notes it shows.",
      "Finish review closes the Review tab and asks what to do with changes that are not in your draft yet.",
      "Give a draft a project, then sort the Drafts page by any column or show one project's drafts.",
      "Back up and Restore are on the Drafts page, and File has Close to go back to your drafts.",
      "Reply to the tutor is a button under replies that came back directly, instead of an empty box."
    ]
  },
  {
    version: "0.9.0", tag: "v0.9.0", date: "14 December 2026",
    headline: "A clearer look, About Draft Desk and Check for new versions",
    changes: [
      "Draft Desk looks like ChordMusic: blue tabs, ribbon buttons with pictures and short names, and one style of button everywhere.",
      "Coloured headers show which side is your draft, which is the tutor and which is the AI's feedback, so they no longer run together.",
      "Help is now a menu: How to use Draft Desk (F1), Check for new versions and About Draft Desk.",
      "About Draft Desk shows your version, what's new and what Draft Desk is made with. In the desktop app, Check for new versions tells you when a new version is out.",
      "The Draft Desk web page offers the newest desktop downloads again (it had stayed at 0.6.0).",
      "Shorter tab names: Ask tutor and Versions.",
      "The desktop app is for Windows and Linux for now. On a Mac, use Draft Desk in your browser."
    ]
  },
  {
    version: "0.8.0", tag: "v0.8.0", date: "14 December 2026",
    headline: "Dark colours, Recently deleted and a guide with pictures",
    changes: [
      "Choose light or dark colours, or follow your computer, in Settings under Screen. Only the screen changes: downloads and Word files stay the same.",
      "The Drafts page is now Draft Desk's home page, with its own top bar and none of a draft's tabs.",
      "A deleted draft goes to Recently deleted on the Drafts page for 30 days, with Bring back, and Undo straight after deleting.",
      "Draft Desk's own message boxes replace the browser's, and say what each button does.",
      "Easy to read (Atkinson Hyperlegible) is a new font for your draft, and comes with Draft Desk so it looks the same on every computer.",
      "Help (or F1) opens a guide to Draft Desk with pictures taken from the app.",
      "In the desktop app, Draft Desk can keep a backup of all your drafts in a folder you choose, such as a OneDrive or Dropbox folder.",
      "Settings has a Simple view section. Nothing is hidden yet: it is where a parent or teacher will later choose what to show."
    ]
  },
  {
    version: "0.7.0", tag: "desktop-v0.7.0", date: "14 December 2026",
    headline: "Word documents, and long direct reviews you can resume",
    changes: [
      "Open Word documents and preview a formatted or plain paste. Repair missing paragraph gaps from File.",
      "Preview numbered sentences, leave out a question, headings or references, and keep citations with their sentences.",
      "Run direct WT4-S reviews in sections. See the checked count, resume interrupted work in History and browse mistakes by type.",
      "Monitor direct requests, stop waiting and save a local diagnostic log. ChatGPT replies stream into Draft Desk without the old five-minute cutoff."
    ]
  },
  {
    version: "0.6.0", date: "13 December 2026",
    headline: "Three more tutor tools and tidier ribbons",
    changes: [
      "Use Map my paragraph (WT3-P) to see each sentence’s job and choose a link to improve. The original WT3 review is still available.",
      "Try Style and Clarity Review (WT6) or follow the subject from sentence to sentence with Flow and Coherence (WT9).",
      "Compare versions across the whole workspace. Follow a comparison link in Feedback to see what has changed.",
      "Find formatting and screen preferences in separate groups on the Draft ribbon. Tabs now wrap when space is tight.",
      "Download the installer for your computer directly from the Draft Desk website."
    ]
  }
];

for (const label of document.querySelectorAll("[data-dd-version]")) {
  label.textContent = "v" + window.DraftDeskReleases[0].version;
}
for (const host of document.querySelectorAll("[data-dd-changes]")) {
  for (const release of window.DraftDeskReleases) {
    const heading = document.createElement("h3");
    heading.textContent = "Draft Desk " + release.version + " · " + release.headline;
    if (release.minor) heading.style.opacity = "0.7";
    const date = document.createElement("p");
    date.innerHTML = "<em></em>";
    date.firstChild.textContent = release.date;
    const list = document.createElement("ul");
    for (const change of release.changes) {
      const item = document.createElement("li");
      item.textContent = change;
      list.append(item);
    }
    host.append(heading, date, list);
  }
}
