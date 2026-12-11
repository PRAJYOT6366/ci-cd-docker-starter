# CI/CD Pipeline with GitHub Actions and Docker

A small, dependency-free Node.js web app used to demonstrate continuous integration and container builds.

The completed one-page project report is available here: [project-report.pdf](project-report.pdf).

## What the pipeline does

On every pull request and every push to `main`, GitHub Actions checks out the code, runs the automated tests, and builds a Docker image. A failed test stops the workflow before the image build. The image is built on the GitHub-hosted runner; publishing it to Docker Hub is an optional extension requiring repository secrets.

## Run locally

Requirements: Node.js 20 or newer. Docker is only needed for the container steps.

```bash
npm test
npm start
```

Open `http://localhost:3000` for the demo page. Check `http://localhost:3000/health` for `{"status":"ok"}`.

## Build and run with Docker

```bash
docker build -t ci-cd-demo:local .
docker run --rm -p 3000:3000 ci-cd-demo:local
```

Or use Docker Compose:

```bash
docker compose up --build
```

Stop Compose with `Ctrl+C`, then run `docker compose down` if needed.

## Put it on GitHub

1. Create an empty GitHub repository.
2. From this folder, run `git init -b main`, `git add .`, and `git commit -m "Build Docker CI demo"`.
3. Add the repository URL as `origin`, then run `git push -u origin main`.
4. Open the repository's **Actions** tab and capture the successful workflow run for the project demonstration.

The workflow is in `.github/workflows/ci.yml`. GitHub-hosted runners provide Docker for the image build. To publish to Docker Hub, add `DOCKERHUB_USERNAME` and `DOCKERHUB_TOKEN` as repository secrets, then add a login and push step to the workflow.

## Project report notes

- **Introduction:** This project demonstrates an automated CI pipeline for a small web service.
- **Abstract:** GitHub Actions runs Node.js tests and builds a Docker image for each pull request and each push to `main`.
- **Tools:** Node.js built-in HTTP server and test runner, Docker, Docker Compose, Git, and GitHub Actions.
- **Steps:** Implement the app and health endpoint; add automated tests; package the app in a Docker image; configure the workflow to test and build; run the container locally and inspect the Actions result.
- **Conclusion:** Automated checks catch basic route regressions, and a successful workflow confirms that the app can be packaged as a container.

## Evidence to include in submission

- Screenshot of a green GitHub Actions run.
- Screenshot of the app in a browser and the `/health` response.
- Screenshot of the container running locally, if Docker is available.
- A concise report of no more than two pages, following the internship instructions.
