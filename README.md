# Rutvik Waghmare — engineering portfolio

Personal engineering portfolio focused on AI evaluation, machine learning and reproducible software systems. The site is designed for GitHub Pages at <https://rooootvik.github.io/portfolio/>.

## Local development

Requires Node.js 22 or newer. There are no third-party runtime or development dependencies.

```sh
npm run dev
```

Open <http://localhost:3000/portfolio/>. To check and preview the deployable output:

```sh
npm run lint
npm test
npm run build
npm start
```

The local server is a development preview only, bound to localhost. Stop it with Ctrl+C. Set `PORT=3001` if needed.

## Architecture

- `site/index.html`: accessible, semantic static page with public project evidence and professional summaries.
- `site/assets/`: self-contained styles, theme control and recorded-fixture interaction.
- `scripts/`: dependency-free build and preview commands.
- `tests/`: document, link, evidence and build checks using Node's built-in test runner.
- `.github/workflows/pages.yml`: checks pull requests and deploys the verified `dist/` artifact from `main`.

The previous Next.js template is retained in Git history. This version uses static HTML/CSS/JavaScript rather than a client-rendered framework because it has no server-side functionality. All main content and navigation work without JavaScript; theme switching and fixture selection progressively enhance the page.

## Deployment

In repository Settings → Pages → Build and deployment → Source, choose **GitHub Actions**. Merge a verified pull request to `main`, then inspect the Pages workflow and live URL. Generated `dist/` files are not committed.

## Editorial policy

The regression demonstration uses recorded synthetic fixtures from LLM Regression Gate v0.2.0, not a live model run. Professional case studies describe technical scope without publishing private work artifacts or attributing agent-generated code as upstream contributions. Employment information and academic achievements are owner-provided. Verify them before publication. Contact uses the owner's public GitHub and LinkedIn links, not a simulated submission form.
