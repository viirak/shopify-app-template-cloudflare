import { boundary } from "@shopify/shopify-app-react-router/server"
import getShopifyApp from "app/shopify.server"
import type { HeadersFunction } from "react-router"
import type { Route } from "./+types"

export const loader = async ({ request, context }: Route.LoaderArgs) => {
  const app = getShopifyApp(context.cloudflare.env)
  await app.authenticate.admin(request)
  return null
}

export const headers: HeadersFunction = (headersArgs) => {
  return boundary.headers(headersArgs)
}
