import getShopifyApp from "app/shopify.server"
import { Form, redirect, useLoaderData } from "react-router"
import type { Route } from "./+types"

export const loader = async ({ request, context }: Route.LoaderArgs) => {
  const url = new URL(request.url)
  const app = getShopifyApp(context.cloudflare.env)

  if (url.searchParams.get("shop")) {
    throw redirect(`/app?${url.searchParams.toString()}`)
  }
  return { showForm: Boolean(app.login) }
}

export default function App() {
  const { showForm } = useLoaderData<typeof loader>()

  return (
    <div>
      <div>
        <h1>Pre-Order Prime</h1>
        <p>A tagline about [your app] that describes your value proposition.</p>
        {showForm && (
          <Form method="post" action="/auth/login">
            <label>
              <span>Shop domain</span>
              <input type="text" name="shop" />
              <span>e.g: my-shop-domain.myshopify.com</span>
            </label>
            <button type="submit">Log in</button>
          </Form>
        )}
        <ul>
          <li>
            <strong>Product feature</strong>. Some detail about your feature and
            its benefit to your customer.
          </li>
          <li>
            <strong>Product feature</strong>. Some detail about your feature and
            its benefit to your customer.
          </li>
          <li>
            <strong>Product feature</strong>. Some detail about your feature and
            its benefit to your customer.
          </li>
        </ul>
      </div>
    </div>
  )
}
