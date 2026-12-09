---
name: skill-hygiene
description: >-
  Anti-drift rules for creating, updating, and sharing agent skills and rules
  across Claude Code and Gemini/Antigravity. Load when authoring a new SKILL.md,
  updating project AGENTS.md/CLAUDE.md, or auditing existing skills for rot.
---

# Skill & Rule Hygiene (Claude + Gemini)

Rules that keep skills accurate, lean, and shared cleanly across Claude Code and Gemini/Antigravity without rotting behind code changes.

## 1. Cross-Tool Single Source of Truth (Zero Duplication)

- **Repo skills:** Store in `.claude/skills/<skill-name>/SKILL.md` (auto-discovered by Claude Code) and expose to Antigravity/Gemini via `.agents/skills.json`:
  ```json
  {
    "entries": [{ "path": ".claude/skills" }]
  }
  ```
- **Repo rules:** Store the canonical guide in `AGENTS.md` (natively read by Antigravity/Gemini) and put `@AGENTS.md` in `CLAUDE.md` (natively imported by Claude Code)—or, in Claude-first repos with an existing `CLAUDE.md`, put `@[Project Guide](CLAUDE.md)` in `AGENTS.md`.
- **Machine-wide shared skills:** Keep project-agnostic personal skills in `~/.agents/skills/`, registered in `~/.gemini/config/skills.json` (and junctioned/linked into `~/.claude/skills/`).

## 2. Authoring Standards

1. **Frontmatter is the router:** Every `SKILL.md` needs a lowercase hyphenated `name` and a crisp `description` stating *what* it covers and *when* (symptoms/keywords) to load it.
2. **Keep `SKILL.md` lean (~80–160 lines):** Put bulky tables, schemas, or historical baselines into `references/` and link to them so progressive disclosure actually saves tokens.
3. **Include `"When NOT to Use This Skill"`:** Prevent sibling skills from overlapping or fighting over triggers.
4. **Commands, never hardcoded counts:** Never hardcode volatile numbers ("349 lines", "23 tests") in a skill—write the one-line command to measure them. Hardcoded numbers are the #1 cause of skill rot.
5. **Never claim a skill supersedes `AGENTS.md`/`CLAUDE.md`:** If the root guide is wrong, fix the root guide immediately instead of writing a contradiction into a skill.
6. **Separate invariants from campaigns:** Long-lived skills hold architectural invariants and runbooks. Time-bound migration/refactor campaigns belong in `docs/` or get archived once shipped so they don't keep triggering months later.

## 3. Maintenance Trigger

Update the relevant skill in the **same PR** whenever you:
- Change a build, test, deploy, or region/infrastructure path (e.g., hosting rewrites, cloud regions, CI scripts).
- Add a new hard security/data invariant or uncover a costly production trap (`failure-archaeology`).
- Delete or rename a core file, script, or environment variable cited by a skill.
