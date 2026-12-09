# 4. Setting up your workstation

> **Goal:** install everything you need, learn just enough terminal to be dangerous, and get SlotSnap running on your machine.
> **Time:** 45–90 minutes (mostly downloads).

## What you're installing and why

| Tool | What it does | Why you need it |
|------|-------------|-----------------|
| **VS Code** | Code editor | See files, review AI changes, run terminals, all in one window |
| **Git** | Version control | Undo anything, save checkpoints, push to GitHub |
| **Node.js (LTS)** | Runs JavaScript tools | `npm install`, `npm run dev`, and the AI CLIs |
| **Claude Code** | AI coding agent | Your main builder |
| **Antigravity CLI** (`agy`) | AI coding agent from Google | Second opinion, big-context reading |
| **GitHub CLI** (`gh`) *(optional)* | GitHub from the terminal | Create repos and pull requests without the website |

## Install: Windows

Open **PowerShell** (Start menu → type "PowerShell") and run these one at a time. `winget` is Windows' built-in installer.

```powershell
winget install Microsoft.VisualStudioCode
winget install Git.Git
winget install OpenJS.NodeJS.LTS
winget install GitHub.cli
```

Close and reopen PowerShell, then check:

```powershell
node -v     # should print v22.x or newer
npm -v
git --version
```

## Install: macOS

Install [Homebrew](https://brew.sh) first (paste the command from its home page into **Terminal**), then:

```bash
brew install --cask visual-studio-code
brew install git node gh
```

## Install the AI tools

**Claude Code:** follow the current instructions at [docs.claude.com](https://docs.claude.com/en/docs/claude-code/setup). At the time of writing:

```bash
# macOS / Linux / WSL
curl -fsSL https://claude.ai/install.sh | bash

# Windows PowerShell
irm https://claude.ai/install.ps1 | iex
```

Then run `claude` in any folder and sign in with your Claude account.

**Antigravity CLI** (Google's replacement for Gemini CLI, [official docs](https://antigravity.google/docs)):

```bash
# macOS / Linux / WSL
curl -fsSL https://antigravity.google/cli/install.sh | bash

# Windows PowerShell
irm https://antigravity.google/cli/install.ps1 | iex
```

Then run `agy --version`, and `agy` in a project folder. The first run asks you to sign in with Google in the browser and to trust the folder.

> Following an older guide that says `npm install -g @google/gemini-cli`? That tool no longer works with personal Google accounts. Use `agy`.

> ⚠️ Only run install commands from the **official** documentation pages. A command that pipes a download into your shell runs whatever that server sends.

## Terminal survival guide

A terminal is a text window where you type commands. You only need about ten.

| Command | What it does | Example |
|---------|-------------|---------|
| `pwd` | **P**rint **w**orking **d**irectory: where am I? | `pwd` |
| `ls` | List files in this folder | `ls` |
| `cd` | **C**hange **d**irectory | `cd sample-app`, `cd ..` (up one level) |
| `mkdir` | Make a folder | `mkdir my-app` |
| `code .` | Open this folder in VS Code | `code .` |
| `npm install` | Download the project's dependencies | run once per project |
| `npm run dev` | Start the development server | leave it running |
| `npm test` | Run the tests | before every commit |
| `git status` | What's changed? | constantly |
| **Ctrl + C** | Stop the running command | stops `npm run dev` |
| **↑ arrow** | Bring back the previous command | saves typing |
| **Tab** | Auto-complete file and folder names | type `cd sam` then Tab |

What npm, `npm run build` and `npx` actually do comes in [Module 4c](./04c-npm-and-versions.md).

What passing tests look like in a terminal:

![Real output of npm test in the SlotSnap project, 27 tests passing](./images/terminal-npm-test-pass.png)

## Why the VS Code terminal is a great option

You can use the AI CLIs in any terminal (Windows Terminal, macOS Terminal, iTerm). Running them **inside VS Code** gives you extra superpowers:

- **Open it:** `` Ctrl + ` `` (backtick), or *View → Terminal*.
- **Split it:** click the split icon to have `npm run dev` on the left and `claude` on the right.
- **See changes live:** as the AI edits files, the **Source Control** panel (Ctrl+Shift+G) shows exactly what changed, line by line. This is your review screen.
- **Click to open:** file paths printed in the terminal are clickable.
- **Extensions:** the Claude Code extension adds diff views and context sharing (selected code becomes part of your prompt).

A layout that works well:

```text
┌──────────────────────────┬──────────────────────────┐
│ Explorer / Source Control│  Editor (the file you're │
│ (what changed?)          │  reviewing)              │
├──────────────────────────┴──────────────────────────┤
│ Terminal 1: npm run dev  │ Terminal 2: claude        │
└──────────────────────────┴──────────────────────────┘
```

## Git in five minutes

Git saves **commits**: snapshots of your project you can always return to.

```bash
git status                 # what changed?
git add -A                 # stage everything for the next snapshot
git commit -m "feat: add booking form"   # take the snapshot
git log --oneline          # list snapshots
git diff                   # see unstaged changes line by line
git switch -c fix/email    # start a branch (a safe parallel copy)
git push                   # upload to GitHub
```

**The golden habit:** commit *before* asking the AI for a big change. If it goes wrong, `git restore .` (discard uncommitted changes) or `git reset --hard HEAD` puts everything back.

Commit message style used in this course ([conventional commits](https://www.conventionalcommits.org)): `feat:` new feature, `fix:` bug fix, `refactor:` restructure without changing behaviour, `docs:`, `test:`, `chore:`.

## Get SlotSnap running

```bash
git clone https://github.com/BuckRodgers/idea-to-app-course.git
cd idea-to-app-course/sample-app
npm install
npm run dev
```

Open <http://localhost:5173>. You should see the landing page with a yellow **Local mode** banner. Then, in a second terminal:

```bash
cd idea-to-app-course/sample-app
claude        # or: agy
```

Ask it: **"Read AGENTS.md and give me a tour of this project."**

> **Port already in use?** If 5173 is taken by another project, Vite picks the next free port and prints it, or run `npm run dev -- --port 5199`.

## Folder habits

- Keep projects in a short path with no spaces, e.g. `C:\dev\my-app` or `~/dev/my-app`. (Spaces and OneDrive-synced folders cause odd errors.)
- One project = one folder = one git repository.
- Never put passwords or API keys in files that get committed. Use `.env.local` (git-ignored). Module 15 covers this.

## 🧪 Exercise

1. Install everything and check the versions.
2. Run SlotSnap locally and make a booking.
3. Open it in VS Code, split the terminal, and run `claude` (or `agy`) next to `npm run dev`.
4. Ask the AI to change the hero headline. Watch the change appear in Source Control, then discard it with `git restore .`.

**Next:** [Module 4b: Version control with GitHub →](./04b-github-version-control.md)
