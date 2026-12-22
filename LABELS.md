# Product terminology

Edit src/product.labels.json. Choose the app by its permanent ID and select an approved library. For another language add a locale beside en-GB. Resolution uses app, product, library and common defaults, in that order. References such as `$app-name` and `$library-name` apply only to labels. Keep identifiers and saved data paths stable. Never translate or substitute through the tutor instructions, feedback or a writer’s draft.

The optional compiler and renderer are pinned separately in labels.lock.json. Run python scripts/check_labels.py to verify them. Refresh only from reviewed prompt-platform/product_labels.py and desktop-platform/product-labels.js revisions. Confirm inheritance and rerun the product build and tests after changes.

## Writing Doctor

Run the sync command in README.md, then node test.cjs, node test-desk.cjs and node test-desk.cjs --desktop. The scripts rebuild the editor from the pinned upstream checkout. The tool titles in product.json are historical bundle metadata. Change user-facing titles in src/product.labels.json and keep the choice order stable for saved bookmarks and pathways.

Check my tone and Identify unnecessary words share WT6. Each stores its choice ID and focus with the sent step. Learn from a mistake is a follow-up to Find my mistakes and needs one finding. Existing saved steps retain their original names. The prompt bodies and their checksums are independent of these labels.

## Trace wording across screens

See [the review guide](tools/label-review/README.md) for the searchable label map, comparison commands and limitations. Run the commands at the repository root. Rebuild this product with `python sync.py ../tutorprompts`. Use the pinned checkout specified in the product instructions when applicable.

Windows users can run `.\Review-UI.cmd` and then `.\Copy-to-Website.cmd` at the repository root. The second makes a website copy, opens it, and asks before publishing it to [UI Review](https://markbeachill.github.io/ui-review/). To see the published screens without running anything, read [screens.txt](https://markbeachill.github.io/ui-review/ui-review/writing-doctor/screens.txt).
