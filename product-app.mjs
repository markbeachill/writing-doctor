// Writing Doctor's settings for the Draft Desk builder (tools/product-app in TutorPrompts).
// Run it through sync.py, which builds the prompts and labels it needs first.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const read = (file) => JSON.parse(readFileSync(join(root, file), "utf8"));
const product = read("product.json");
const spec = read("src/product.labels.json");
const labels = spec.labels[spec.defaultLocale];
const tools = spec.libraries["writing-doctor"].tools;
const REPO = "markbeachill/writing-doctor";
const SITE = "https://markbeachill.github.io/writing-doctor/";
const UPSTREAM_SITE = "https://markbeachill.github.io/tutorprompts/";
const NAME = "Writing Doctor";
const DESKTOP = "Writing Doctor Desktop";

// In order: the longer phrases first, so the short words cannot break them.
const words = [
  ["Draft Desk (AI Personal Tutor Toolkit)", NAME],
  ["Draft Desk (pilot) | AI Personal Tutor Toolkit", NAME],
  [" from the AI Personal Tutor Toolkit", ""],
  ["AI Personal Tutor Toolkit", "TutorPrompts"],
  ["Draft Desk", NAME],
  ["Ask the tutor about this", "Check this"],
  ["Ask the tutor", labels.review],
  ["Ask tutor", labels.review],
  ["Which kind of help do you want?", labels.choose],
  ["Choose a tool, then send your writing", "Choose one check. You make every revision."],
  ["What should the tutor look at?", labels["select-text"]],
  ["Check the options for this draft", labels.options],
  ["For the tutor", labels.context],
  ["Send it to the tutor", "Send to AI"],
  ["Send to the tutor", "Send to AI"],
  ["Copy prompt instead", "Copy prompt and text instead"],
  ["You are new to this, you are under 18, or the computer is shared", "You are new to this, or the computer is shared"],
  ["If your school, university or workplace gives you", "If your workplace gives you"],
  ["the rules on AI use where you study or work", "your organisation’s rules on AI use"],
  ["are meant for adults, or for younger people with a parent's or guardian's agreement where the service allows it", "are meant for adults"],
  ["Assignment brief", "Document brief"],
  ["course, module or assignment", "project or client"],
  ["nursing or history", "a client briefing"],
  ["For example, History module 2", "For example, Board papers"],
  ["For example, Essay 2: attendance and timetables", "For example, Briefing for department heads"],
  ["For example, I'm not sure my argument is clear", "For example, I'm not sure the request is clear"],
  ["Made-up writing with the kinds of problem students often have, at GCSE, A level and university level.", "Try a fictional workplace document before sharing any of your own writing."],
  ["Follow your course rules on AI use. Do not include names or private information in what you send.", labels.privacy],
  ["Follow your course rules on AI use.", "Follow your organisation’s rules on AI use."],
  ["These options are meant for adults, or for younger students with a parent's or guardian's agreement.", "These options are meant for adults."],
  ["What a good tutor should notice", "What to look for"],
  ["a parent or teacher", "you"],
  ["your teacher", "a colleague"],
  ["a teacher", "a colleague"],
  ["school or work computer", "shared or work computer"],
  ["AI tutor feedback", labels.feedback],
  ["the AI tutor's feedback", labels["history-feedback"]],
  ["a different tutor tool", "a different writing check"],
  ["Tutor tool", "Writing check"],
  ["a tutor tool", "a writing check"],
  ["Tutor prompts", labels.review],
  ["tutor prompts", "writing checks"],
  ["Student", "Writer"],
  ["student", "writer"],
  ["Tutor", "Coach"],
  ["tutor", "coach"],
  // The rules above must not reword the family's name.
  ["CoachPrompts", "TutorPrompts"],
];

const practice = [{
  id: "project",
  title: "Practice: Project update",
  level: "work",
  subject: "Operations",
  taskType: "Email",
  brief: "Update a client on a delivery.",
  kind: labels["tool.mistakes.title"],
  about: "A short email with agreement and punctuation problems.",
  tools: ["WT4-S", "WT9"],
  lookFor: ["The subject and verb in the opening sentence.", "The apostrophe in Fridays."],
  text: "The revised dates is now in the calendar. We will confirm the delivery after Fridays meeting. Please tell us if the new time works for you.",
}];

const releases = [{
  version: product.version,
  tag: "desktop-v" + product.version,
  date: product.released,
  minor: false,
  headline: product.headline,
  changes: product.changes,
}];

export default {
  web: join(root, "dist"),
  name: [["Draft Desk", NAME]],
  words,
  links: [
    [UPSTREAM_SITE + "draft-desk/", SITE],
    ["https://github.com/markbeachill/tutorprompts", "https://github.com/" + REPO],
  ],
  replace: { "js/catalogue.js": join(root, ".build/catalogue.js") },
  pages: { "how-to-use-ai.html": join(root, "src/how-to-use-ai.html") },
  add: {
    "css/doctor.css": join(root, "branding/doctor.css"),
    "css/doctor.svg": join(root, "branding/doctor.svg"),
    "guide.html": join(root, "src/guide.html"),
    "js/guide-labels.js": join(root, "src/guide-labels.js"),
  },
  files: {
    "app.html": {
      patches: [
        ["</head>", '<link rel="icon" href="css/doctor.svg"/>\n<link rel="stylesheet" href="css/doctor.css"/>\n</head>'],
        ['<header class="dd-bar">', '<header class="dd-bar">\n  <img class="doctor-mark" src="css/doctor.svg" width="28" height="28" alt=""/>'],
        ["<option>Essay</option>", "<option>Email</option><option>Briefing</option><option>Letter</option><option>Essay</option>"],
      ],
    },
    "js/identity.js": { strings: { "tutor-desktop": "writing-doctor-desktop", "tutor-web": "writing-doctor-web" } },
    "js/core.js": { constants: { DEFAULT_LEVEL: "work" }, strings: { Student: "Writer", Tutor: "Coach" } },
    "js/practice.js": { constants: { DRAFTS: practice } },
    "js/handoff.js": {
      constants: {
        CHOICES: Object.entries(tools).filter(([, t]) => !t.requires)
          .map(([choiceId, t]) => ({ tool: t.code, label: labels[`tool.${choiceId}.title`], choiceId })),
      },
      // The website also says who will read the document.
      patches: [["    return ok;\n  }\n\n  // A title", '    ok.audience = String(h.audience || "");\n    return ok;\n  }\n\n  // A title']],
    },
    "js/app.js": {
      strings: { Tutor: "Coach" },
      patches: [
        ["    openAskWith((tools.find((t) => t.choiceId", '    p.options.subject = h.audience || "Professional writing";\n    writeOptionsToForm();\n    saveSoon();\n    openAskWith((tools.find((t) => t.choiceId'],
        ["${d.tools.map(esc).join(", "${d.tools.map((code) => esc(toolByCode(code)?.title || code)).join("],
      ],
    },
    "js/updates.js": { strings: { "markbeachill/tutorprompts": REPO, "Draft-Desk-": "Writing-Doctor-Desktop-" } },
    "js/releases.js": { constants: { "window.DraftDeskReleases": releases } },
  },
  desktop: {
    out: join(root, ".build/app"),
    name: DESKTOP,
    icon: join(root, "branding/icon.png"),
    files: {
      "main.js": {
        // app:// pages open the same page of the website; the site itself is one folder up.
        strings: { [UPSTREAM_SITE]: SITE, "draft-desk/": "", "Draft-Desk": "Writing-Doctor" },
        patches: [
          ["const SMOKE =", `// Keep the Windows profile people had before the app was renamed.
if (process.env.DRAFT_DESK_SMOKE !== "1") {
  const profile = path.join(app.getPath("appData"),"Writing Doctor");
  fs.mkdirSync(profile,{recursive:true});
  app.setPath("userData",profile);
}
const SMOKE =`],
          ['        { label: "AI Personal Tutor Toolkit website", click: () => shell.openExternal(SITE) },\n', ""],
        ],
      },
      "ai-bridge.js": {},
      "libraries.js": {},
      "scripts/smoke.mjs": {},
    },
    package: {
      name: product.slug,
      productName: DESKTOP,
      desktopName: "writing-doctor.desktop",
      version: product.version,
      description: "Writing checks for professional writers",
      homepage: SITE,
      repository: { url: `https://github.com/${REPO}.git` },
      build: {
        appId: "io.github.markbeachill.writingdoctor",
        productName: DESKTOP,
        artifactName: "Writing-Doctor-${version}-${os}-${arch}.${ext}",
        nsis: { shortcutName: DESKTOP },
        win: { artifactName: "Writing-Doctor-Desktop-${version}-win-x64.${ext}" },
        linux: { artifactName: "Writing-Doctor-Desktop-${version}-linux-x86_64.${ext}", category: "Office" },
      },
    },
  },
};
