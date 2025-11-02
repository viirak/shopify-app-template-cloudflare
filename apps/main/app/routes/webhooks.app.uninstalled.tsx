import getShopifyApp from "~/shopify.server"
import type { Route } from "./+types"

export const action = async ({ request, context }: Route.ActionArgs) => {
  const app = getShopifyApp(context.cloudflare.env)
  const { shop, session, topic } = await app.authenticate.webhook(request)
  console.log(`Received ${topic} webhook for ${shop}`)
  // Webhook requests can trigger multiple times and after an app has already been uninstalled.
  // If this webhook already ran, the session may have been deleted previously.
  if (session) {
    await context.cloudflare.env.SESSION_KV.delete(shop)
    // todo: delete or update data from DB
  }
  return new Response()
}
