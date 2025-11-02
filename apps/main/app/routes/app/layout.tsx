import { AppProvider } from "@shopify/shopify-app-react-router/react"
import { boundary } from "@shopify/shopify-app-react-router/server"
import { getShopifyApp } from "app/shopify.server"
import {
  type HeadersFunction,
  Outlet,
  useLoaderData,
  useRouteError
} from "react-router"
import type { Route } from "../+types"

export const loader = async ({ request, context }: Route.LoaderArgs) => {
  const app = getShopifyApp(context.cloudflare.env)
  await app.authenticate.admin(request)
  return { apiKey: context.cloudflare.env.SHOPIFY_CLIENT_ID || "" }
}

export default function App() {
  const { apiKey } = useLoaderData<typeof loader>()

  return (
    <AppProvider embedded apiKey={apiKey}>
      <s-app-nav>
        <s-link href="/app">Home</s-link>
        <s-link href="/app/additional">Additional page</s-link>
      </s-app-nav>
      <Outlet />
    </AppProvider>
  )
}

// Shopify needs React Router to catch some thrown responses, so that their headers are included in the response.
export function ErrorBoundary() {
  return boundary.error(useRouteError())
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs)
}
