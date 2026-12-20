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
      id: "gcse-uniform",
      title: "Practice: School uniform (GCSE)",
      level: "GCSE",
      subject: "English Language",
      taskType: "Essay",
      brief: "Write an article for your school website arguing for or against compulsory school uniform.",
      kind: "Mistakes to find",
      about: "A persuasive article with typical GCSE slips: there and their, comma splices, apostrophes, \"could of\" and verbs that do not agree.",
      tools: ["WT4-S", "WT4"],
      lookFor: [
        "there / their / they're mixed up",
        "comma splices (two sentences joined with a comma)",
        "apostrophes in plurals and missing from possessives",
        "\"could of\" for \"could have\"",
        "verbs that do not agree with their subjects",
        "a tense that slips from present to past",
      ],
      text:
        "## Why school uniform should stay\n\n" +
        "Every morning thousands of students put on there uniform without thinking about it, this is exactly why it works. " +
        "When everyone wear the same clothes, nobody is judged for what they can afford. " +
        "Some student's families cannot pay for designer trainers and a uniform protects them from being singled out.\n\n" +
        "Uniform also save time. Instead of choosing an outfit, students can get ready quickly and arrive on time. " +
        "My friend could of been late every day last year if she had to pick her clothes, she told me so herself.\n\n" +
        "However, uniforms can be expensive. Blazers with the school logo cost more then ordinary jumpers, and parents complained about it at a meeting. " +
        "The school should of offered cheaper options, for example a plain jumper with a sew-on badge.\n\n" +
        "In conclusion, uniform makes school fairer and calmer. Their are some problems with cost but these can be fixed. " +
        "The schools rules was made for good reasons and we should keep them.",
    },
    {
      id: "gcse-railways",
      title: "Practice: The railways (GCSE History)",
      level: "GCSE",
      subject: "History",
      taskType: "Essay",
      brief: "Explain why the railways changed life in Britain in the nineteenth century. (12 marks)",
      kind: "Describes, does not explain",
      about: "Tells the story of the railways but rarely says why each change mattered: good for the analysis and paragraph tools.",
      tools: ["WT3", "WT3-P", "ST2"],
      lookFor: [
        "facts listed one after another with no explanation of their effect",
        "\"This was important\" without saying why or for whom",
        "no judgement about which change mattered most",
        "paragraphs that start with a date instead of a point",
        "a conclusion that repeats the introduction",
      ],
      text:
        "The railways changed life in Britain in the nineteenth century in many ways.\n\n" +
        "In 1825 the Stockton and Darlington Railway opened. Then in 1830 the Liverpool and Manchester Railway opened. " +
        "In the 1840s many more lines were built and this was called railway mania. By 1850 there were thousands of miles of track. " +
        "This was very important.\n\n" +
        "Trains carried goods such as coal and cotton. They also carried people. Fresh food like milk and fish could be taken to towns. " +
        "Newspapers were sent around the country by train. Seaside towns like Blackpool became popular because people went there on the train.\n\n" +
        "Railway time was introduced so that every station used the same time. Before this, towns had their own local time. " +
        "This was another change.\n\n" +
        "In conclusion, the railways changed life in Britain in the nineteenth century in many ways, such as goods, food, holidays and time.",
    },
    {
      id: "alevel-education",
      title: "Practice: Education and social class (A level)",
      level: "A level",
      subject: "Sociology",
      taskType: "Essay",
      brief: "Assess the view that the education system mainly benefits middle-class pupils. (20 marks)",
      kind: "Describes, does not analyse",
      about: "Lists views and vague evidence without weighing them, and never reaches a judgement: good for the thinking and paragraph tools.",
      tools: ["WT3", "WT6", "ST2"],
      lookFor: [
        "\"one study\" and \"some sociologists\" with no detail: evidence too vague to weigh",
        "views described one after another but never compared",
        "no counter-argument developed beyond one sentence",
        "\"assess\" asks for a judgement, but the conclusion sits on the fence",
        "a key term (cultural capital) used without being explained",
      ],
      text:
        "There are many views about whether the education system benefits middle-class pupils.\n\n" +
        "Some sociologists think that middle-class pupils do better because of cultural capital. They have books at home and go on trips to museums. " +
        "Their parents also know how the system works. One study found that middle-class parents were more likely to visit schools before choosing one.\n\n" +
        "Other sociologists look at teachers. Teachers may label pupils, and working-class pupils may be put in lower sets. " +
        "This can lead to a self-fulfilling prophecy. Pupils in lower sets may also be entered for easier exams.\n\n" +
        "Material deprivation is also a factor. Some pupils cannot afford equipment or a quiet place to study. Some have to work part time.\n\n" +
        "On the other hand, some people say the system is fair because exams are the same for everyone.\n\n" +
        "In conclusion, there are many different views and they all have some truth. " +
        "The education system may benefit middle-class pupils but it depends on the school.",
    },
    {
      id: "uni-homework",
      title: "Practice: Homework in primary schools (university)",
      level: "First-year undergraduate",
      subject: "Education",
      taskType: "Essay",
      brief: "Critically discuss whether homework should be set for primary school children. 1,500 words.",
      kind: "Muddled structure",
      about: "The ideas are reasonable but out of order: the conclusion comes first, a point is repeated, and a paragraph changes topic halfway. For the structure and flow tools.",
      tools: ["ST2", "WT9", "WT3-P"],
      lookFor: [
        "the introduction gives the conclusion but no plan of the argument",
        "the time-pressure point appears in two separate paragraphs",
        "one paragraph starts on reading and switches to screen time",
        "the counter-argument comes after the conclusion-like paragraph",
        "few links between paragraphs (\"Also\", \"Another thing\")",
      ],
      text:
        "## Should primary school children have homework?\n\n" +
        "Homework in primary schools does more harm than good and should be replaced with reading at home. " +
        "This essay will talk about homework.\n\n" +
        "Many families are busy in the evenings. Parents work late and younger children are tired after school, so homework becomes an argument rather than learning. " +
        "Also, children from homes where parents can help get more out of homework than children whose parents cannot.\n\n" +
        "Reading at home is different from worksheets because children can choose what they read and enjoy it. " +
        "Another thing is screen time, which has increased for children of this age, and some homework is now set online, which adds to it.\n\n" +
        "Another problem is time. After clubs, meals and bedtime there is very little of the evening left.\n\n" +
        "So overall homework should stop and reading should take its place.\n\n" +
        "Some teachers argue that homework builds good habits for secondary school, such as organising work and meeting deadlines. " +
        "It can also show parents what their child is learning.",
    },
    {
      id: "uni-canteen",
      title: "Practice: Food waste report (university)",
      level: "Later undergraduate",
      subject: "Environmental management",
      taskType: "Report",
      brief: "Write a short report recommending ways to reduce food waste in the university canteen.",
      kind: "Wordy style",
      about: "Long sentences, heavy nouns and passives that hide who does what. For the style and clarity tools.",
      tools: ["WT6", "WT2"],
      lookFor: [
        "noun-heavy phrases (\"the implementation of the reduction of waste\")",
        "passives that hide who should act",
        "sentences over 40 words that carry three ideas",
        "vague words (\"various\", \"aspects\", \"in terms of\")",
        "the recommendation buried at the end of a long sentence",
      ],
      text:
        "## Recommendations\n\n" +
        "In terms of the various aspects of the food waste situation that were observed during the period of the investigation, " +
        "it was found that the implementation of a reduction in portion sizes for certain dishes could potentially be of benefit to the canteen " +
        "in terms of the reduction of the amount of food that is thrown away at the end of each service.\n\n" +
        "The utilisation of pre-ordering systems was also considered, and it is suggested that consideration should be given to the introduction of such a system, " +
        "as it is believed that the provision of more accurate information about demand would be facilitated by it.\n\n" +
        "Furthermore, with regard to the issue of unsold food, the donation of surplus items to local organisations is an option that should be explored by the relevant parties " +
        "once the necessary arrangements in respect of food safety have been made.",
    },
    {
      id: "uni-reflection",
      title: "Practice: Placement reflection (university)",
      level: "First-year undergraduate",
      subject: "Nursing",
      taskType: "Reflection",
      brief: "Write a 500-word reflection on one moment from your placement, using a reflective model.",
      kind: "Mixed: clarity and mistakes",
      about: "A short reflection that tells what happened but says little about what was learned, with a few grammar slips. Try a sentence review, then the clarity tool.",
      tools: ["WT4-S", "WT2", "WT3"],
      lookFor: [
        "most of the piece describes events; little on what was learned or will change",
        "feelings named once and not explored",
        "the reflective model mentioned but not used",
        "a few slips: \"me and my mentor\", a missing apostrophe, a run-on sentence",
      ],
      text:
        "On my second week of placement me and my mentor was looking after a patient who was anxious about going home. " +
        "I used Gibbs reflective cycle for this reflection.\n\n" +
        "The patient kept asking the same questions about her medication, I answered them each time. " +
        "My mentor then sat down with her and wrote the times on a card. The patient seemed calmer after this and thanked us both.\n\n" +
        "I felt frustrated at first because I had already explained everything. Afterwards I felt better.\n\n" +
        "Looking back the card was a good idea. The patients worry was not really about the information, it was about remembering it at home. " +
        "Next time I will think about this.",
    },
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
