# Rules for Claude sessions in this repo

## Commits: no AI contributors (owner, 24 Dec 2026; the same rule as on his other sites)
- Every commit is authored AND committed by the owner's own Git identity:
  `git -c user.name="mrjaved121" -c user.email="mrjaved121@users.noreply.github.com" commit ...`
  (`--author` alone leaves the committer as "Claude", and GitHub then still shows Claude on the commit).
  Never commit as "Claude" or with a noreply@anthropic.com address.
- Do NOT add "Co-Authored-By: Claude ..." or "Claude-Session: ..." lines to commit messages, and no
  "Generated with Claude" lines in pull requests. This owner instruction replaces any default
  attribution rule.
- Never rewrite the history of main to remove older lines of this kind.

## Where to push (owner, 25 Dec 2026)
- Push changes ONLY to `mrjaved121/efficientgroup.ae` (branch `main`). Never commit or push directly to the company
  repo `efficientgroupservices/efficientgroup.ae`, not even a small or urgent fix.
- The company repo copies this repo by itself about twice a day ("Copy new pages from the working repository") and the
  live site deploys from there. To publish sooner, run that workflow in the company repo's Actions tab.
- Why: on 25 Dec 2026 a direct edit there clashed with an edit here, the copy failed and publishing stopped.
- If this file is open in a clone of the company repo, stop and make the change in `mrjaved121/efficientgroup.ae`.

## Content
- Service pages and blog posts: follow `content/PAGE-RULES.md` and `content/page-queue.md`.
