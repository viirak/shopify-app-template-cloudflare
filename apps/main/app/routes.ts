import {
  index,
  layout,
  prefix,
  type RouteConfig,
  route
} from "@react-router/dev/routes"

export default [
  index("routes/index.tsx"),
  ...prefix("auth", [
    route("login", "routes/login.tsx"),
    route("login/:sth", "routes/login.sth.tsx")
  ]),
  ...prefix("app", [
    layout("routes/app/layout.tsx", [
      index("routes/app/index.tsx"),
      route("additional", "routes/app/additional.tsx")
    ])
  ])
] satisfies RouteConfig

// todo: /
// todo: /app
// todo: /app/additional
// todo: /auth/login
// todo: /auth/callback
// todo: /webhooks/app/uninstalled
// todo: /webhooks/app/scopes_update
