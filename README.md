# Writing Doctor

The site uses the upstream TutorPrompts generator, Draft Desk web editor and Electron host directly. TutorPrompts supplies prompt-platform and desktop-platform 1.0.0. platforms.lock.json records the independently verified release commits and file checksums. The build checks both before import. The prompts come from the pinned commit. `sync.py` adds the authorship rule, makes the two edits listed in `sources.json`, and names this app in the phrases the writer sees (0.28.0).

## Reproduce

Use Node 24 and Python 3.12. Clone the repository specified in product.json at its exact commit. Set TP to that clean checkout. Run in the Writing Doctor root.

    npm ci --ignore-scripts
    npm ci --prefix "$TP/tools/product-app"
    python sync.py "$TP"
    node test.cjs
    node test-desk.cjs

The sync step refreshes dist and the disposable .build/app/desktop directory. It invokes the upstream build_app_outputs function with writing-doctor.yml and compares all 20 selected outputs against the release. The upstream generator requires WT4 as the base of WT4-S. Only the selected variant ships. The ten tools include WT5-E, reached from WT4-S in Draft Desk. Sources and exceptions are recorded in sources.json.

The editor is Draft Desk, turned into Writing Doctor by the builder in TutorPrompts (`tools/product-app`). `product-app.mjs` holds Writing Doctor's words, settings and practice document, `branding/` its icon and colours, and `src/guide.html` its guide. Everything in `dist/draft-desk` is built. If Draft Desk changes something a setting relies on, the build stops and names it.

To update the pin, review changes in generated sources, the product exceptions and the UI integration. Check upstream generator validation and run the upstream tests in the original repo, including its AT10 tests which need the full educational catalogue.

## The website

The live site is the `gh-pages` branch. Merging to `main` publishes it (`.github/workflows/website.yml`). When a merge changes the version, the site waits for the desktop release, so its download links work. `scripts/website.py OUTPUT COMMIT` makes the files from `dist`. It gives the website its own browser storage names, because the family's sites share one web address. Never publish `dist` directly: people's saved drafts would seem to vanish.

## Example chats

`dist/examples` holds one real chat for each check. The chats are in `testing/records` (never edit one), and the words around them in `testing/examples.json`. After changing either, run `python scripts/examples.py`. The chats of 22 December 2026 were made with one AI as the coach, a second as the writer and a third marking the result against the test cards in TutorPrompts (`tools/prompt-tests/cards/draft-desk-cards.md`). When a prompt changes, the old chats still say which version they used.

## The portable build

The Windows portable build uses the official electron-v39.8.10-win32-x64.zip from the Electron GitHub release, verified against its release checksum.

    python windows.py /path/to/electron-v39.8.10-win32-x64.zip /output/Writing-Doctor-Windows-x64.zip

Extract the entire archive and run Writing Doctor Desktop.exe. The build is unsigned. On Windows, set DRAFT_DESK_SMOKE=1 only for the temporary-profile startup test. Browser drafts and desktop libraries do not automatically synchronise. The standard desktop host offers optional AI connections, so use copy mode for a manual workflow. No live AI provider test was performed.
