# Release 0.1 operations

The overlay targets the Stage 2 tree at commit `028e3fa`. GitHub Pages serves
the repository root. The published reading text is in the HTML. The correction
files under `text/` are the page Markdown generated from that same text.
Accepted corrections need to be incorporated into the HTML and downloadable
editions by a maintainer.

The local preparation checkpoint is `verify.json` alongside the overlay, with
`ledger.tsv` and `release/release-manifest.tsv`. The `release-evidence/verify.json`
in the repository records the content checks before the packaging step. See
[the scan gate](gate-notA.md) and [release counts](counts.json).

In the preparation workspace, run `python3 verify.py` to recheck the staged
release and preview. Run `node browser-check.cjs` outside the restricted sandbox
to check the rendered preview before publishing. Apply `rsync -a release/ <tree>/`
to the Stage 2 checkout, then publish the Markdown, EPUB and SHA256SUMS from
`dist/` with the GitHub release. Verify that Pages serves the deployed commit
and that the published release assets match the saved hashes.

To roll back the site, revert the release commit on main and verify the Pages
deployment. Manage the GitHub release assets independently of the site revert.
