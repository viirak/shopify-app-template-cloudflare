# Shopify App Template Cloudflare Worker

This is a template for building a Shopify app using Cloudflare Workers. It uses the [Shopify App CLI](https://shopify.dev/apps/tools/cli) to scaffold the app and the [Cloudflare Workers](https://workers.cloudflare.com/) to deploy it.

This codebase is organized as Monorepo, using Turborepo to manage the build and deployment process. Check out the [Turborepo documentation](https://turbo.build/repo/docs) for more information.

## Apps
Apps are located in the `apps` directory. Each app is a separate Cloudflare Worker, and can be deployed independently. Each worker has its own `wrangler.toml` file, which is used to configure the worker. The `wrangler.toml` file is also used to configure the build process for the worker. It communicates with each other using the Cloudflare Bindings.

- Apps/main: this is the main app, which is the entry point for the app. It is responsible for authentication and authorization, and for proxying requests to the other apps. It is also responsible for handling the app's settings page. It's React Router app.

- Apps/asyc: this is the async app, which is responsible for handling the app's async tasks. It is a separate worker, and is not accessible from the outside world. It is only accessible from the main app. It's Node.js app.

## Packages
Packages are located in the `packages` directory. They are shared between the apps.

- Packages/database: this is the database package, which is responsible for connecting to the database and migrations.

- Packages/shared: this is the shared package, which contains utility functions and types that are shared between the apps.

## Getting Started

1. Install the Shopify App CLI
2. Run `shopify app create` and select `Cloudflare Worker` as the platform
3. Follow the instructions to configure the app
4. Run `turbo run dev` to start the development server
5. Open the app in your browser at `http://localhost:8787`
