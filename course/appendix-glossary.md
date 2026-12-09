# Appendix: Glossary

Plain-English definitions of terms used in this course. For UI parts with pictures, see [Module 7](./07-frontend-vocabulary.md).

## Building & tools

| Term | Meaning |
|------|---------|
| **AI coding agent** | An AI that can read and edit files and run commands in your project (Claude Code, Antigravity CLI) |
| **CLI** | Command-line interface: a program you use by typing in a terminal |
| **Terminal / shell** | The text window where you type commands (PowerShell, Terminal, bash, zsh) |
| **IDE / editor** | The program for editing code (VS Code) |
| **Repository (repo)** | A project folder tracked by git |
| **Commit** | A saved snapshot of your project |
| **Branch** | A parallel line of work you can merge later |
| **Pull request (PR)** | A request to merge a branch, with a place to review it |
| **Merge** | Combine a branch's changes into another branch |
| **Tag** | A named pointer to a specific commit (`step-1`) |
| **Diff** | The line-by-line difference between two versions |
| **npm** | Node's package manager: installs libraries and runs scripts |
| **Package / dependency / library** | Code written by others that your project uses |
| **`package.json`** | The list of your project's dependencies and scripts |
| **Dev server** | A local server that shows your app and reloads on save (`npm run dev`) |
| **Build** | Turning your source code into optimised files for production (`npm run build`) |
| **Bundle** | The JavaScript/CSS files produced by the build |
| **Lint / linter** | A tool that flags suspicious code (oxlint, ESLint) |
| **Type-check** | TypeScript verifying that values are used correctly |
| **MCP** | Model Context Protocol: a standard way to give AI tools extra capabilities |
| **Skill** | A `SKILL.md` checklist/procedure an AI loads when relevant |
| **Instruction file** | `CLAUDE.md` / `AGENTS.md` / `GEMINI.md`: project rules the AI reads automatically |
| **Context window** | How much text an AI can consider at once |
| **Plan mode** | A mode where the AI proposes changes but can't edit until you approve |

## Front end

| Term | Meaning |
|------|---------|
| **Front end** | What runs in the user's browser: pages, buttons, forms |
| **Back end** | What runs on servers: databases, APIs, business logic |
| **HTML** | The structure of a page |
| **CSS** | The styling of a page |
| **JavaScript / TypeScript** | The behaviour; TypeScript adds types to catch mistakes |
| **React** | A library for building UIs from components |
| **Component** | A reusable piece of UI (`<BookingForm />`) |
| **Props** | Inputs passed to a component |
| **State** | Data a component remembers and that changes over time |
| **Hook** | A React function for state/effects (`useState`, `useEffect`, custom `useToast`) |
| **Render** | React turning components into what you see |
| **SPA** | Single-page app: one HTML page, JavaScript swaps the content |
| **Route** | A URL path that shows a particular page (`/anatomy`) |
| **Vite** | The fast dev server and build tool SlotSnap uses |
| **Tailwind CSS** | Styling with small utility classes in the markup |
| **Utility class** | A class that does one thing (`p-4`, `text-center`) |
| **Design token** | A named design value reused everywhere (`brand-600`) |
| **Responsive** | Adapts to screen size |
| **Breakpoint** | A screen width where the layout changes |
| **Accessibility (a11y)** | Making apps usable by everyone, including keyboard and screen-reader users |
| **ARIA** | Attributes that give assistive technology extra information (`aria-invalid`) |
| **DOM** | The browser's live structure of the page |
| **DevTools** | The browser's built-in developer tools (F12) |
| **Console** | Where errors and log messages appear in DevTools |
| **HMR** | Hot module replacement: the dev server updates the page as you save, without a full reload |

## Data & back end

| Term | Meaning |
|------|---------|
| **Database** | Organised, persistent storage for your app's data |
| **SQL / relational** | Tables with rows and columns, linked by keys (Postgres, Supabase) |
| **NoSQL / document** | Collections of JSON-like documents (Firestore) |
| **Table / row / column** | Spreadsheet-like structure in SQL databases |
| **Collection / document** | Folder-like groups of records in Firestore |
| **Schema / data model** | The shape of your data |
| **Migration** | A versioned file that changes the database structure |
| **Constraint** | A database rule (e.g. unique date+time, name 2–80 chars) |
| **Query** | A request for data |
| **Index** | A lookup structure that makes queries fast |
| **API** | A defined way for programs to talk to each other |
| **REST** | A common style of web API using URLs and HTTP methods |
| **SDK / client library** | A package that makes calling a service easy (`@supabase/supabase-js`, `firebase`) |
| **Auth / authentication** | Proving who someone is (login) |
| **Authorisation** | Deciding what they're allowed to do |
| **RLS** | Row Level Security: Postgres policies controlling access per row |
| **Security rules** | Firestore's access-control language |
| **Publishable / anon key** | A public key that identifies your Supabase project |
| **Secret / service_role key** | A Supabase key that bypasses RLS. Server-only |
| **Environment variable** | A setting provided outside the code (`VITE_DATA_BACKEND`) |
| **`.env.local`** | A local, git-ignored file holding environment variables |
| **localStorage** | Small key/value storage inside one browser |
| **Repository pattern** | Hiding storage behind an interface so it can be swapped |
| **Transaction** | Several database changes that succeed or fail together |
| **Real-time** | Data changes pushed to the app instantly |

## Deploy & domains

| Term | Meaning |
|------|---------|
| **Deploy** | Publish a version of your app to the internet |
| **Host / hosting** | The service serving your app (Vercel) |
| **Production / preview / development** | Live site / test URL per branch / your computer |
| **Rollback** | Return to a previous deployment |
| **Domain** | Your web address (`slotsnap.app`) |
| **Apex / root domain** | The domain without `www` |
| **Subdomain** | A prefix (`www.`, `app.`) |
| **Registrar** | Where you buy a domain (Squarespace, Cloudflare, Vercel) |
| **DNS** | The internet's address book |
| **Nameservers** | The DNS provider in charge of your domain |
| **A / CNAME / MX / TXT record** | Point to an IP / point to a name / route email / text for verification and email security |
| **Propagation** | The delay while DNS changes spread |
| **SSL / TLS / HTTPS** | Encryption between browser and site (the padlock) |
| **CDN** | A network serving your files from locations near users |

## Quality, process & security

| Term | Meaning |
|------|---------|
| **MVP** | Minimum viable product |
| **PRD** | Product requirements document (your `PLAN.md`) |
| **User story** | "As a…, I want…, so that…" |
| **Acceptance criteria** | Checkable conditions for "done" |
| **Sprint** | A short fixed period of focused work |
| **Backlog** | The ordered list of possible work |
| **Velocity** | How much you typically finish per sprint |
| **Retro** | A look back: keep / stop / try |
| **Refactor** | Improve structure without changing behaviour |
| **Technical debt** | Shortcuts that make future changes harder |
| **Code smell** | A sign that code may need refactoring |
| **Unit / component / end-to-end test** | Tests of a function / a UI piece / a full user journey |
| **TDD** | Test-driven development: write the failing test first |
| **Regression** | A bug that returns after being fixed |
| **Bug report** | Steps, expected, actual, environment |
| **Stack trace** | The list of function calls leading to an error |
| **Log level** | debug / info / warn / error |
| **Error boundary** | A React component that catches crashes and shows a fallback |
| **XSS** | Cross-site scripting: injecting malicious scripts via user input |
| **CSP** | Content Security Policy: a header limiting where scripts and data can come from |
| **OWASP Top 10** | A widely used list of the most critical web security risks |
| **2FA** | Two-factor authentication |
| **Key rotation** | Replacing a key with a new one and revoking the old |
| **GDPR** | EU/UK data-protection law |
