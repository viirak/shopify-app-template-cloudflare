import {
  ApiVersion,
  AppDistribution,
  shopifyApp
} from "@shopify/shopify-app-react-router/server"
import { KVSessionStorage } from "@shopify/shopify-app-session-storage-kv"

export function getShopifyApp(
  env: Cloudflare.Env
): ReturnType<typeof shopifyApp> {
  return shopifyApp({
    apiKey: env.SHOPIFY_CLIENT_ID || "",
    clientId: env.SHOPIFY_CLIENT_ID || "",
    apiSecretKey: env.SHOPIFY_API_SECRET || "",
    apiVersion: ApiVersion.October25,
    scopes: env.SCOPES?.split(","),
    appUrl: env.SHOPIFY_APP_URL || "",
    authPathPrefix: "/auth",
    sessionStorage: new KVSessionStorage(env.SESSION_KV),
    distribution: AppDistribution.AppStore,
    ...(env.SHOP_CUSTOM_DOMAIN
      ? { customShopDomains: [env.SHOP_CUSTOM_DOMAIN] }
      : {})
  })
}

export default getShopifyApp
export const apiVersion = ApiVersion.October25
// export const addDocumentResponseHeaders = shopify.addDocumentResponseHeaders
// export const authenticate = shopify.authenticate
// export const unauthenticated = shopify.unauthenticated
// export const login = shopify.login
// export const registerWebhooks = shopify.registerWebhooks
// export const sessionStorage = shopify.sessionStorage
