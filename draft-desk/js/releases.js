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
    "version": "0.29.1",
    "tag": "desktop-v0.29.1",
    "date": "23 December 2026",
    "minor": false,
    "headline": "The downloaded voice stops less often",
    "changes": [
      "The downloaded voice now gets several sentences ready ahead, so it pauses less between them. In the desktop app it also uses more of your computer's power, so it is quicker.",
      "Choose a voice no longer tells you how to add Windows' Narrator voices. Windows does not let Writing Doctor or most browsers use them."
    ]
  }
];

for (const label of document.querySelectorAll("[data-dd-version]")) {
  label.textContent = "v" + window.DraftDeskReleases[0].version;
}
for (const host of document.querySelectorAll("[data-dd-changes]")) {
  for (const release of window.DraftDeskReleases) {
    const heading = document.createElement("h3");
    heading.textContent = "Writing Doctor " + release.version + " · " + release.headline;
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
