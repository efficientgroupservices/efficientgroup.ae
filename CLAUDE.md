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

## Content
- Service pages and blog posts: follow `content/PAGE-RULES.md` and `content/page-queue.md`.
