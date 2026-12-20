# Writing Doctor

The site uses the upstream TutorPrompts generator, Draft Desk web editor and Electron host directly. TutorPrompts supplies prompt-platform and desktop-platform 1.0.0. platforms.lock.json records the independently verified release commits and file checksums. The build checks both before import and checks the staged desktop again. The generated prompts are unchanged from 690b804.

## Reproduce

Use Node 24 and Python 3.12. Clone the repository specified in product.json at its exact commit. Set TP to that clean checkout. Run in the Writing Doctor root.

    npm ci --ignore-scripts
    python sync.py "$TP"
    node test.cjs
    node test-desk.cjs

The sync step refreshes dist and the disposable .build/desktop directory. It invokes the upstream build_app_outputs function with writing-doctor.yml and compares all 20 selected outputs against the release. The upstream generator requires WT4 as the base of WT4-S. Only the selected variant ships. The ten tools include WT5-E, reached from WT4-S in Draft Desk. Sources and exceptions are recorded in sources.json. To update the pin, review changes in generated sources, the product exceptions and the UI integration. Check upstream generator validation and run the upstream tests in the original repo, including its AT10 tests which need the full educational catalogue.

The Windows portable build uses the official electron-v39.8.10-win32-x64.zip from the Electron GitHub release, verified against its release checksum.

    python windows.py /path/to/electron-v39.8.10-win32-x64.zip /output/Writing-Doctor-Windows-x64.zip

Extract the entire archive and run Writing Doctor Desktop.exe. The build is unsigned. On Windows, set DRAFT_DESK_SMOKE=1 only for the temporary-profile startup test. Browser drafts and desktop libraries do not automatically synchronise. The standard desktop host offers optional AI connections, so use copy mode for a manual workflow. No live AI provider test was performed.
