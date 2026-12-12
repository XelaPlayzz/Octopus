import Stripe from "stripe";

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed." });
  }

  const { STRIPE_SECRET_KEY, STRIPE_PRICE_ID } = process.env;
  if (!STRIPE_SECRET_KEY || !STRIPE_PRICE_ID) {
    return response.status(500).json({ error: "Stripe is not configured." });
  }

  const stripe = new Stripe(STRIPE_SECRET_KEY);
  const origin = `${request.headers["x-forwarded-proto"] || "https"}://${request.headers.host}`;

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [{ price: STRIPE_PRICE_ID, quantity: 1 }],
      metadata: { edition: "octopus-unlimited" },
      success_url: `${origin}/?edition=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/?edition=cancelled`
    });
    return response.status(200).json({ url: session.url });
  } catch (error) {
    console.error("Could not create Stripe Checkout session.", error);
    return response.status(500).json({ error: "Could not create checkout." });
  }
}
