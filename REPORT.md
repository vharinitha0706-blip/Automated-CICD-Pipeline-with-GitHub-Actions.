# Task 4 – Project Report
## Automated CI/CD Pipeline with GitHub Actions

### 1. Aim
To automate code validation, testing, Docker image creation, and image publishing using GitHub Actions.

### 2. Tools used
GitHub, GitHub Actions, Node.js, npm, ESLint, Docker, and GitHub Container Registry (GHCR).

### 3. Implementation
The workflow is stored at `.github/workflows/ci-cd.yml`. It runs for pull requests to `main` and pushes to `main`. The validation job checks out the code, sets up Node.js, installs dependencies, runs ESLint, and executes unit tests. If validation succeeds on a push to `main`, the next job builds the Docker image and publishes it to GHCR using the automatically provided `GITHUB_TOKEN`.

### 4. Security
The workflow uses the built-in GitHub token and explicit `packages: write` permission. No credentials are hard-coded in the project.

### 5. Expected result
A successful workflow run displays green checkmarks for linting, unit tests, and Docker image publishing. The Actions run provides verification logs.

### 6. Proof to submit
Submit the public GitHub repository URL and a successful GitHub Actions run URL or screenshots showing green checks and build logs.

### 7. Conclusion
The project demonstrates a basic CI/CD pipeline that automates code quality checks, unit testing, container image building, and publishing.
