import getShopifyApp from "~/shopify.server"
import type { Route } from "./+types"

export const action = async ({ request, context }: Route.ActionArgs) => {
  const app = getShopifyApp(context.cloudflare.env)
  const { payload, session, topic, shop } =
    await app.authenticate.webhook(request)
  console.log(`Received ${topic} webhook for ${shop}`)
  const current = payload.current as string[]
  if (session) {
    // todo: update data from DB
    await context.cloudflare.env.SESSION_KV.put(shop, JSON.stringify(current))
  }
  return new Response()
}
