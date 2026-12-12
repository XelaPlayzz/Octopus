import Stripe from "stripe";

export default async function handler(request, response) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return response.status(405).json({ error: "Method not allowed." });
  }

  const sessionId = request.query.session_id;
  if (!sessionId || typeof sessionId !== "string") {
    return response.status(400).json({ error: "Missing checkout session." });
  }
  if (!process.env.STRIPE_SECRET_KEY) {
    return response.status(500).json({ error: "Stripe is not configured." });
  }

  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    const paid = session.payment_status === "paid"
      && session.metadata?.edition === "octopus-unlimited";
    return response.status(200).json({ paid });
  } catch (error) {
    console.error("Could not verify Stripe Checkout session.", error);
    return response.status(400).json({ error: "Invalid checkout session." });
  }
}
