import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";

export const config = {
  api: {
    bodyParser: false,
  },
};

export async function POST(req: NextRequest) {
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!webhookSecret) {
    console.error("STRIPE_WEBHOOK_SECRET is not configured");
    return NextResponse.json(
      { error: "Webhook secret not configured" },
      { status: 500 }
    );
  }

  try {
    const rawBody = await req.text();
    const signature = req.headers.get("stripe-signature");

    if (!signature) {
      return NextResponse.json(
        { error: "Missing stripe-signature header" },
        { status: 400 }
      );
    }

    let event;

    try {
      event = stripe.webhooks.constructEvent(
        rawBody,
        signature,
        webhookSecret
      );
    } catch (err) {
      console.error("Webhook signature verification failed:", err);
      return NextResponse.json(
        { error: "Invalid signature" },
        { status: 400 }
      );
    }

    console.log(`Processing webhook event: ${event.type}`);

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as {
          id: string;
          customer: string | null;
          subscription: string | null;
          customer_email: string | null;
          metadata: {
            userId?: string;
          };
        };

        const userId = session.metadata?.userId;
        const stripeSubscriptionId = session.subscription as string | null;
        const stripeCustomerId = session.customer as string | null;

        if (!userId) {
          console.error("No userId in session metadata");
          return NextResponse.json(
            { error: "Missing userId in session" },
            { status: 400 }
          );
        }

        if (!stripeCustomerId) {
          console.error("No customer in session");
          return NextResponse.json(
            { error: "Missing customer in session" },
            { status: 400 }
          );
        }

        if (!stripeSubscriptionId) {
          console.error("No subscription in session");
          return NextResponse.json(
            { error: "Missing subscription in session" },
            { status: 400 }
          );
        }

        // Get subscription details
        const subscription = await stripe.subscriptions.retrieve(stripeSubscriptionId);
        const priceId = subscription.items.data[0].price.id;
        const status = subscription.status;

        // Create or update subscription in database
        const existing = await prisma.subscription.findFirst({
          where: { userId },
        });

        if (existing) {
          await prisma.subscription.update({
            where: { id: existing.id },
            data: {
              stripePriceId: priceId,
              stripeSubId: stripeSubscriptionId,
              status,
            },
          });
        } else {
          await prisma.subscription.create({
            data: {
              userId,
              stripePriceId: priceId,
              stripeSubId: stripeSubscriptionId,
              status,
            },
          });
        }

        console.log(`Subscription created/updated for user ${userId}`);
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as {
          id: string;
          customer: string;
        };

        // Update subscription status in database
        await prisma.subscription.updateMany({
          where: {
            stripeSubId: subscription.id,
          },
          data: {
            status: "canceled",
          },
        });

        console.log(`Subscription ${subscription.id} canceled`);
        break;
      }

      case "customer.subscription.updated": {
        const subscription = event.data.object as {
          id: string;
          items: {
            data: Array<{
              price: { id: string };
            }>;
          };
          status: string;
        };

        const priceId = subscription.items.data[0].price.id;
        const status = subscription.status;

        // Update subscription in database
        await prisma.subscription.updateMany({
          where: {
            stripeSubId: subscription.id,
          },
          data: {
            stripePriceId: priceId,
            status,
          },
        });

        console.log(`Subscription ${subscription.id} updated`);
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true }, { status: 200 });
  } catch (error) {
    console.error("Webhook handler error:", error);

    return NextResponse.json(
      {
        error: "Webhook handler failed",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
