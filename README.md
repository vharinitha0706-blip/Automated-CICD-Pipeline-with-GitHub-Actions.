# Task 4 – Automated CI/CD Pipeline with GitHub Actions

## Objective
Automate code validation, unit testing, Docker image creation, and publishing to GitHub Container Registry (GHCR).

## Project structure
```text
.github/workflows/ci-cd.yml
src/app.js
test/app.test.js
Dockerfile
.dockerignore
eslint.config.mjs
package.json
package-lock.json
```

## Pipeline stages
1. Runs for pull requests targeting `main` and pushes to `main`.
2. ESLint checks JavaScript source files.
3. Node.js test runner checks the `/health` endpoint.
4. Docker image is built after validation succeeds.
5. On a push to `main`, the image is published to GHCR.

## Run locally
Requirements: Node.js 20 or newer and npm.
```bash
npm ci
npm run lint
npm test
npm start
```
Open `http://localhost:3000/health` to check the health endpoint.

## Upload to GitHub
1. Create a **public** repository, for example `task4-cicd-pipeline`.
2. Upload all project files and folders. Keep `.github/workflows/ci-cd.yml` at this exact path.
3. Commit/push to the `main` branch.
4. Open the repository's **Actions** tab and select **CI-CD Pipeline**.
5. Wait for both jobs to finish. Green checks indicate success; open the run to view logs.
6. After a successful push to `main`, the image is published under the repository's Packages.

## Secrets and security
The workflow uses GitHub's automatically provided `GITHUB_TOKEN`; no personal access token is required. It grants `packages: write` permission to the workflow. Never commit passwords or tokens. If publishing is blocked by repository/organization policy, check Actions permissions and package access settings.

## Expected proof
- Public GitHub repository link.
- Successful GitHub Actions workflow run with green checkmarks.
- Build logs showing lint, tests, and Docker image publishing.

After the first workflow run, you can add this badge (replace OWNER and REPOSITORY):
```markdown
[![CI-CD Pipeline](https://github.com/OWNER/REPOSITORY/actions/workflows/ci-cd.yml/badge.svg)](https://github.com/OWNER/REPOSITORY/actions/workflows/ci-cd.yml)
```
