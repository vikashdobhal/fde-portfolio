# Skills and subagents

## Build order
| Step | Subagent | Result | Can edit files |
| --- | --- | --- | --- |
| 1 | `planner` | Ordered plan and checks | No |
| 2 | `ui-designer` | Layout, copy and token spec | No |
| 3 | `frontend-builder` | Working static section | Yes |
| 4 | `motion-engineer` | Motion with a reduced-motion path | Yes |
| 5 | `qa-reviewer` | Problems, worst first | No |
| 6 | You, with `/git-sync` | Commit and push | You approve each step |

Example: "Use the planner agent to plan a case study page for ada-scan."

Small edits can skip to step 3, then 5.

## Skills
| Skill | Use it for |
| --- | --- |
| [`/design-system`](.claude/skills/design-system/SKILL.md) | Colour, type and voice |
| [`/build-section`](.claude/skills/build-section/SKILL.md) | Adding or changing a section |
| [`/motion`](.claude/skills/motion/SKILL.md) | Scroll, canvas and pointer effects |
| [`/quality-check`](.claude/skills/quality-check/SKILL.md) | Checks before release |
| [`/git-sync`](.claude/skills/git-sync/SKILL.md) | Commit, pull and push. Only you can start it |

Agents live in `.claude/agents/`. Git permissions live in `.claude/settings.json`.
