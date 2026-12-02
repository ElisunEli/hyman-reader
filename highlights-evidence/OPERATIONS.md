# Stage 1 — local word alignment

`stage1.py` reads the existing site checkout, the October 29 corpus, and the November card universe. The renderer checks the saved context and normalized A, aligns changed regions at word boundaries, skips aligned B, and falls back to a region marker when it cannot establish a word location. Legacy dialog pages keep region-level annotations. HTML is never rewritten in the source checkout.

Run the pilot from this directory with `python3 -B stage1.py --pilot`; its checkpoint is `stage1-refined-pilot/checkpoint.json`. From the workspace root, launch a fresh full build with:

```sh
scripts/bgrun.sh hyman-highlights-stage1-refined python3 -B work/hyman-html-highlights/stage1.py
```

Follow `scripts/bgrun.sh status hyman-highlights-stage1-refined`. The build uses forty-page shard checkpoints under `stage1-refined/staged`; the authoritative final checkpoint is `stage1-refined/checkpoint.json`. The job checks byte identity of original HTML after removing annotations, checks scan links/hashes and decoding, opens representative pages in Chrome, and records a seeded 20-anchor review list in `stage1-refined/sample.tsv`. These checks do not establish the correctness of candidate readings against the printed scans.

Output directories must be fresh: after a failed attempt, preserve the failed output and job log before a reviewed retry. For rollback, use the untouched `preview/contents.html` or the copy in `baseline-20261126/`; stage 1 output never replaces either. No commit, push, or deployment is part of this procedure. Stage 2 requires Eli's go-ahead.

Refined alignment also handles B in the November source and A in the October site, but only with unique two-word flanks on each side in both texts. The original 67.8% run remains under `stage1/`. Full verification reconciles the independent reserve audit (8,291 cards), the fallback reduction, and rendered-anchor counts. Next, on authorization: stage 2 adds display filters and an opt-in alternate reading; verify on mobile width and legacy pages before moving to scans, feedback, or search.
