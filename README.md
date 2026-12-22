# ReleaseTrack

ReleaseTrack is a React-based Progressive Web App (PWA) built to demonstrate
production-style CI/CD, deployment automation, and automatic PWA updates.

## Application Details

- Application: ReleaseTrack
- Initial release: 1.0.0
- Release number: 1
- Frontend: React
- Build tool: Vite
- PWA: vite-plugin-pwa and Workbox
- CI/CD: Jenkins with a reusable shared library
- Deployment: Docker and Nginx

## Features

- Release version and deployment information
- Release notes
- Deployment environment and health status
- PWA manifest and application icons
- Service worker with automatic update support
- Offline-capable application shell

## Local Development

Requirements:
- Node.js
- npm

Install dependencies:

    npm ci

Start development server:

    npm run dev

Run lint:

    npm run lint

Create production build:

    npm run build

Preview production build:

    npm run preview

## Release Update Demonstration

The project will demonstrate:

1. Deploy ReleaseTrack 1.0.0.
2. Install the PWA in a supported browser.
3. Publish a new release, such as 1.1.0.
4. Build and deploy through Jenkins.
5. Verify that the installed PWA receives the new release without reinstalling.

## Project Status

Initial application and PWA configuration completed.
CI/CD pipeline and production deployment are planned next.
