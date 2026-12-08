# Skills the course author uses

Four project-agnostic skills used daily while building the apps in this course. They work in **Claude Code** and **Antigravity CLI** (same `SKILL.md` format). See [Module 6](../course/06-ai-skills.md#skills-worth-installing).

| Skill | Loads when you… | What it prevents |
|-------|-----------------|------------------|
| [`change-control-discipline`](change-control-discipline/SKILL.md) | change auth, database rules, migrations, payments, secrets or deploys | Risky changes shipped without the right checks, and the AI touching production on its own |
| [`evidence-based-qa`](evidence-based-qa/SKILL.md) | are about to say "done", "fixed" or "works" | "Tests pass" when the real claim was a layout, a security rule or a live deploy |
| [`research-methodology`](research-methodology/SKILL.md) | chase an uncertain bug or performance hunch | Speculative fixes; write a falsifiable prediction first |
| [`skill-hygiene`](skill-hygiene/SKILL.md) | write or update skills and `AGENTS.md` | Skills that rot behind the code, and duplicate copies for each AI tool |

## Install

Personal (every project), sharing one copy between both tools:

```bash
# macOS / Linux
mkdir -p ~/.agents/skills
cp -r skills/* ~/.agents/skills/ && rm ~/.agents/skills/README.md
ln -s ~/.agents/skills/evidence-based-qa ~/.claude/skills/evidence-based-qa   # repeat per skill
```

On Windows, copy the folders into `%USERPROFILE%\.claude\skills\` (Claude Code) and register `~/.agents/skills` for Antigravity, or simply copy them into `%USERPROFILE%\.gemini\config\skills\` as well.

Per project: copy a folder into `.claude/skills/` and add `.agents/skills.json` (see `sample-app/`).

Then check: `/skills` in either tool should list them.

MIT licensed, like the rest of this repo. Edit them: a skill you've tuned to your own projects beats a generic one.
