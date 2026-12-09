import { defineConfig } from 'vitepress'

const REPO_URL = 'https://github.com/BuckRodgers/idea-to-app-course'

/**
 * Course pages link to repo files (sample-app, skills, .github) with relative paths like
 * ../sample-app/AGENTS.md so they work when read on GitHub. On the website
 * those files don't exist, so point them at the same file on GitHub instead.
 */
function rewriteRepoLinks(href: string): string {
  const match = href.match(/^\.\.\/((?:sample-app|skills|\.github)(?:\/.*)?)$/)
  if (!match) return href
  const path = match[1]
  const isFolder = !/\.[a-z]+$/i.test(path)
  return `${REPO_URL}/${isFolder ? 'tree' : 'blob'}/main/${path}`
}

export default defineConfig({
  title: 'Idea to App',
  description: 'Build, launch and maintain your app with AI tools: from idea to paying customers.',
  lang: 'en-GB',
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]],
  cleanUrls: true,
  lastUpdated: true,
  srcExclude: ['README.md'],
  // Links to http://localhost:5173 are meant for the learner's own machine.
  ignoreDeadLinks: 'localhostLinks',
  markdown: {
    config(md) {
      const defaultRender =
        md.renderer.rules.link_open ?? ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))
      md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
        const href = tokens[idx].attrGet('href')
        if (href) {
          const rewritten = rewriteRepoLinks(href)
          if (rewritten !== href) {
            tokens[idx].attrSet('href', rewritten)
            tokens[idx].attrSet('target', '_blank')
            tokens[idx].attrSet('rel', 'noreferrer')
          }
        }
        return defaultRender(tokens, idx, options, env, self)
      }
    },
  },
  themeConfig: {
    nav: [
      { text: 'Start', link: '/00-welcome' },
      { text: 'Pick your data path', link: '/10-pick-your-data-path' },
      { text: 'Prompt library', link: '/appendix-prompt-library' },
    ],
    sidebar: [
      { text: 'Start here', items: [{ text: '0. Welcome', link: '/00-welcome' }] },
      {
        text: 'Part 1: Plan',
        items: [
          { text: '1. Idea to plan', link: '/01-idea-to-plan' },
          { text: '2. Niche & selling', link: '/02-niche-and-selling' },
        ],
      },
      {
        text: 'Part 2: Tools',
        items: [
          { text: '3. Choosing tools', link: '/03-choosing-tools' },
          { text: '4. Workstation', link: '/04-workstation' },
          { text: '4b. Version control (GitHub)', link: '/04b-github-version-control' },
          { text: '4c. npm, scripts & versions', link: '/04c-npm-and-versions' },
          { text: '5. Working with AI', link: '/05-working-with-ai' },
          { text: '6. AI skills', link: '/06-ai-skills' },
        ],
      },
      {
        text: 'Part 3: Build',
        items: [
          { text: '7. Front-end vocabulary', link: '/07-frontend-vocabulary' },
          { text: '8. Tailwind basics', link: '/08-tailwind-basics' },
          { text: '9. Build-along', link: '/09-build-along' },
        ],
      },
      {
        text: 'Part 4: Data (choose a route)',
        items: [
          { text: '10. Pick your data path', link: '/10-pick-your-data-path' },
          { text: '🅰️ Route A: Supabase', link: '/10a-route-supabase' },
          { text: '🅱️ Route B: Firebase', link: '/10b-route-firebase' },
          { text: '🅲 Route C: Local only', link: '/10c-route-local-only' },
        ],
      },
      {
        text: 'Part 5: Ship',
        items: [{ text: '11. Deploy & domains', link: '/11-deploy-and-domains' }],
      },
      {
        text: 'Part 6: Maintain',
        items: [
          { text: '12. Bugs & logging', link: '/12-bugs-and-logging' },
          { text: '13. Principles', link: '/13-principles' },
          { text: '14. Sprints', link: '/14-sprints' },
          { text: '15. Security', link: '/15-security' },
          { text: '16. Launch', link: '/16-launch' },
          { text: '17. After launch', link: '/17-after-launch' },
        ],
      },
      {
        text: 'Appendix',
        items: [
          { text: 'Glossary', link: '/appendix-glossary' },
          { text: 'Prompt library', link: '/appendix-prompt-library' },
          { text: 'Cheat sheets', link: '/appendix-cheatsheets' },
        ],
      },
    ],
    socialLinks: [{ icon: 'github', link: REPO_URL }],
    search: { provider: 'local' },
    outline: { level: [2, 3] },
    editLink: {
      pattern: `${REPO_URL}/edit/main/course/:path`,
      text: 'Suggest an edit on GitHub',
    },
    footer: {
      message: 'Course text <a href="/LICENSE">CC BY-NC-SA 4.0</a> · Code MIT · Built with AI, reviewed by humans',
    },
  },
})
