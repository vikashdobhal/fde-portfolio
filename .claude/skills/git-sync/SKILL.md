---
name: git-sync
description: Commit, pull or push this portfolio to GitHub with the owner approving each step.
disable-model-invocation: true
---
# Git sync

The owner types `/git-sync`. Nothing here runs without their approval.

1. Follow the quality-check skill. Stop if anything fails.
2. Show `git status` and a short summary of the diff. Check for secrets and stray files.
3. Propose a commit message, then ask before `git commit`.
4. If the remote already has a `main` branch, ask before `git pull --rebase origin main`. Skip this on the first push. If there are conflicts, stop and explain them.
5. Name the branch and remote, then ask before `git push` (`git push -u origin main` the first time). Push straight to `main`; open a pull request only if the owner asks.

Never force-push. A yes to one step is not a yes to the next.
