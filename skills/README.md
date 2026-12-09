# The author's personal skills

Four project-agnostic skills the course author uses every day, in both **Claude Code** and **Antigravity CLI** (same `SKILL.md` format).

**Where they came from:** the author's booking tool has detailed *project* skills (research methodology, validation and QA, failure archaeology, payments, and more), built up while developing it. In December 2026 the author asked Antigravity to distil the parts that apply to any project into these four personal skills. [Module 6](../course/06-ai-skills.md#from-project-skills-to-personal-skills) shows how to do the same with yours.

| Skill | Loads when you… | What it prevents |
|-------|-----------------|------------------|
| [`change-control-discipline`](change-control-discipline/SKILL.md) | change auth, database rules, migrations, payments, secrets or deploys | Risky changes shipped without the right checks, and the AI touching production on its own |
| [`evidence-based-qa`](evidence-based-qa/SKILL.md) | are about to say "done", "fixed" or "works" | "Tests pass" when the real claim was a layout, a security rule or a live deploy |
| [`research-methodology`](research-methodology/SKILL.md) | chase an uncertain bug or performance hunch | Speculative fixes; write a falsifiable prediction first |
| [`skill-hygiene`](skill-hygiene/SKILL.md) | write or update skills and `AGENTS.md` | Skills that rot behind the code, and duplicate copies for each AI tool |

They mention files like `failure-archaeology` and `AGENTS.md` that exist in the author's projects. Skills follow those pointers only when the files exist, so they work without them.

## Install

Keep one copy and link it into each tool ("one brain, all agents"):

```bash
# macOS / Linux
mkdir -p ~/.agents/skills ~/.claude/skills
cp -r skills/change-control-discipline skills/evidence-based-qa skills/research-methodology skills/skill-hygiene ~/.agents/skills/
for s in ~/.agents/skills/*; do ln -s "$s" ~/.claude/skills/; done
```

```powershell
# Windows PowerShell: junctions instead of symlinks
foreach ($s in Get-ChildItem "$env:USERPROFILE\.agents\skills") { New-Item -ItemType Junction -Path "$env:USERPROFILE\.claude\skills\$($s.Name)" -Target $s.FullName }
```

For Antigravity, list the folder in `~/.gemini/config/skills.json`:

```json
{ "entries": [{ "path": "~/.agents/skills" }] }
```

Check with `/skills` in either tool.

MIT licensed, like the rest of the code in this repo. Tune them to your own projects: that's the point.
