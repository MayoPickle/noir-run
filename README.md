# noir.run

Landing page for `noir.run`, built with Next.js.

## Local development

```bash
npm install
npm run dev
```

## Run with Docker

Build and run locally:

```bash
docker compose up --build
```

The site will be available on `http://localhost:3000`.

## GitHub Actions

This repo includes two workflows:

- `Publish Docker Image`
  Pushes a production image to `ghcr.io/<owner>/<repo>` on every push to `main`, and also supports manual runs.
- `Deploy Container`
  A manual one-click deploy workflow that connects to your server over SSH, pulls the selected image tag from GHCR, replaces the running container, and starts the new one.

## Required GitHub Secrets

Add these repository secrets before using the deploy workflow:

- `DEPLOY_HOST`: server hostname or IP
- `DEPLOY_USER`: SSH username
- `DEPLOY_SSH_KEY`: private SSH key used by GitHub Actions
- `DEPLOY_PORT`: optional SSH port, defaults to `22`
- `GHCR_USERNAME`: GitHub username that can read the image package
- `GHCR_TOKEN`: GitHub token or PAT with package read access

## Deployment flow

1. Push to `main` or run `Publish Docker Image` manually.
2. Open the `Deploy Container` workflow in GitHub Actions.
3. Click `Run workflow`.
4. Choose the image tag, host port, and container name if needed.

By default, the deploy workflow runs:

```bash
docker pull ghcr.io/<owner>/<repo>:latest
docker rm -f noir-run || true
docker run -d --name noir-run --restart unless-stopped -p 3000:3000 ghcr.io/<owner>/<repo>:latest
```
