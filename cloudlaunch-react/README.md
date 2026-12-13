# CloudLaunch React Frontend

A responsive cloud deployment dashboard demo built with React and Vite. It is designed for the Containerization, Registry Management and CI/CD assignment.

## Requirements
- Node.js 20 or newer
- npm
- Docker (for container build/run)

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## Run tests
```bash
npm test
```

## Production build
```bash
npm run build
```

## Build Docker image
```bash
docker build -t cloudlaunch-frontend:v1 .
```

## Run container
```bash
docker run -d --name cloudlaunch -p 8080:80 cloudlaunch-frontend:v1
```
Open http://localhost:8080.

## Push to Docker Hub
Replace `YOUR_DOCKERHUB_USERNAME` with your Docker Hub username:
```bash
docker login
docker tag cloudlaunch-frontend:v1 YOUR_DOCKERHUB_USERNAME/cloudlaunch-frontend:v1
docker push YOUR_DOCKERHUB_USERNAME/cloudlaunch-frontend:v1
```

## Notes
- The Dockerfile uses a multi-stage build: Node builds the app, and Nginx serves the optimized static files.
- `nginx.conf` supports React client-side routes.
- Two Vitest component tests are included for later Jenkins pipeline integration.
