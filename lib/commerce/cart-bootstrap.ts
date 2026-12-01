import "server-only";
import { cookies } from "next/headers";
import { cartHandlers } from "./cart-handlers";
import { createPublicStorefront, createRequestContext } from "./storefront";

/**
 * True when the server can already tell the cart page has no lines, so the
 * empty message is in the first HTML instead of waiting on the client cart
 * fetch. A cart cookie with a failed read stays unknown (false) and the
 * client store still loads the cart.
 */
export async function cartIsEmptyOnServer() {
  const jar = await cookies();
  const cookieHeader = jar
    .getAll()
    .map((cookie) => `${cookie.name}=${encodeURIComponent(cookie.value)}`)
    .join("; ");

  if (!/(?:^|;\s*)cart=/.test(cookieHeader)) return true;

  try {
    const request = new Request("https://www.balcoffee.com/cart", {
      headers: { cookie: cookieHeader },
    });
    const storefrontClient = createPublicStorefront(
      createRequestContext(request),
    );
    const result = await cartHandlers.get({ request, storefrontClient });
    const nodes = result.data.cart?.lines?.nodes;
    return !nodes || nodes.length === 0;
  } catch {
    return false;
  }
}
