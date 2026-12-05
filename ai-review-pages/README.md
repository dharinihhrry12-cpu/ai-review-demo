# AI code review + GitHub Pages deploy

    push / pull request -> ESLint + Semgrep + OSV-Scanner -> Gemini review -> gate -> build -> Pages

| Check | Tool |
|---|---|
| Lint (JavaScript) | ESLint |
| SQL injection, XSS, secrets | Semgrep |
| Known CVEs in dependencies | OSV-Scanner |
| Logic and security review, fix suggestions | Gemini |

## Setup
1. Copy `.github/` and `public/` into your repo (keep the same paths). Use your own site files in `public/`.
2. Get an API key at https://aistudio.google.com/apikey
3. Repo **Settings > Secrets and variables > Actions > New repository secret**: name `GEMINI_API_KEY`.
4. Repo **Settings > Pages > Source**: select **GitHub Actions**.
5. Check **Issues** is enabled, then push to `main`.

## Optional repository variables
| Variable | Default | Meaning |
|---|---|---|
| `GEMINI_MODEL` | `gemini-3.8-flash` | Model to use |
| `BLOCK_ON` | `high` | Lowest severity that stops deploy (`critical`, `high`, `medium`, `low`, `none`) |
| `SITE_DIR` | `public` | Folder to publish (for Vite use `dist`) |

## Where results appear
- Actions run page (summary table)
- Pull request comment
- A GitHub Issue named "AI code review findings" (push or manual run; closes when nothing is left)
- `code-review-reports` artifact

## Test it (demo)
Create a branch, add `demo/bad.js`, and open a pull request. The check should fail.

```js
const express = require("express");
const mysql = require("mysql");
const app = express();
const db = mysql.createConnection({ host: "localhost" });

app.get("/user", (req, res) => {
  // SQL injection: user input joined into the query
  db.query("SELECT * FROM users WHERE id = '" + req.query.id + "'", (e, r) => res.send(r));
  eval(req.query.code); // unsafe eval
});
```

For a CVE test, also commit a `package.json` + `package-lock.json` that uses an old package such as `lodash@4.17.15`.
Remove the demo files afterwards.

## Limits
- GitHub Pages hosts static files only. PHP, Java or Node backends can be reviewed here but will not run on Pages.
- On the Gemini free tier, Google may use submitted content to improve its products. Do not use it on private or sensitive code.
- Secret redaction is basic. Never commit real keys.
- AI can be wrong or be misled by text in the code. Scanner results block independently of it.
- If Gemini is unavailable, the scanners still gate the deploy.
- To make pull requests unmergeable when blocked, add a branch protection rule that requires the `review` check.
