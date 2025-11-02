import { AppProvider } from "@shopify/shopify-app-react-router/react"
import {
  type LoginError,
  LoginErrorType
} from "@shopify/shopify-app-react-router/server"
import { getShopifyApp } from "app/shopify.server"
import { useState } from "react"
import { Form, useActionData, useLoaderData } from "react-router"
import type { Route } from "./+types"

export function loginErrorMessage(loginErrors: LoginError) {
  const missing = loginErrors.shop === LoginErrorType.MissingShop
  if (missing) return { shop: "Please enter your shop domain to log in" }
  const invalid = loginErrors.shop === LoginErrorType.InvalidShop
  if (invalid) return { shop: "Please enter a valid shop domain to log in" }
  return {}
}

export const loader = async ({ request, context }: Route.LoaderArgs) => {
  const app = getShopifyApp(context.cloudflare.env)
  const errors = loginErrorMessage(await app.login(request))
  return { errors }
}

export const action = async ({ request, context }: Route.ActionArgs) => {
  const app = getShopifyApp(context.cloudflare.env)
  const errors = loginErrorMessage(await app.login(request))
  return { errors }
}

export default function Auth() {
  const loaderData = useLoaderData<typeof loader>()
  const actionData = useActionData<typeof action>()
  const [shop, setShop] = useState("")
  const { errors } = actionData || loaderData

  return (
    <AppProvider embedded={false}>
      <s-page>
        <Form method="post">
          <s-section heading="Log in">
            <s-text-field
              name="shop"
              label="Shop domain"
              details="example.myshopify.com"
              value={shop}
              onChange={(e) => setShop(e.currentTarget.value)}
              autocomplete="on"
              error={errors.shop}></s-text-field>
            <s-button type="submit">Log in</s-button>
          </s-section>
        </Form>
      </s-page>
    </AppProvider>
  )
}
