import express from "express";
import { google } from "googleapis";

const app = express();
app.use(express.json());
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", process.env.CORS_ORIGIN || "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

// In-memory store for starter/dev; replace with PostgreSQL pool using server/schema.sql
const subscriptions = new Map();
const quotas = new Map();

function getQuota(userId) {
  if (!quotas.has(userId)) {
    quotas.set(userId, { freePdfsLeft: 3, freeSolvesLeft: 3, points: 60, creditsEur: 0 });
  }
  return quotas.get(userId);
}

function isSubscriptionActive(userId) {
  const sub = subscriptions.get(userId);
  if (!sub) return false;
  if (sub.status !== "active" && sub.status !== "grace_period") return false;
  if (sub.expiryTime && Date.now() > Date.parse(sub.expiryTime)) return false;
  return true;
}

async function verifyGooglePlaySubscription(packageName, subscriptionId, purchaseToken) {
  const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!clientEmail || !privateKey) {
    throw new Error("Missing GOOGLE_CLIENT_EMAIL or GOOGLE_PRIVATE_KEY");
  }

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/androidpublisher"],
  });

  const androidpublisher = google.androidpublisher({ version: "v3", auth });
  const res = await androidpublisher.purchases.subscriptionsv2.get({
    packageName,
    token: purchaseToken,
  });

  const data = res.data || {};
  const latestLine = Array.isArray(data.lineItems) ? data.lineItems[0] : null;
  const expiryTime = latestLine?.expiryTime || null;
  const state = data.subscriptionState || "UNKNOWN";

  const statusMap = {
    SUBSCRIPTION_STATE_ACTIVE: "active",
    SUBSCRIPTION_STATE_IN_GRACE_PERIOD: "grace_period",
    SUBSCRIPTION_STATE_ON_HOLD: "on_hold",
    SUBSCRIPTION_STATE_CANCELED: "canceled",
    SUBSCRIPTION_STATE_EXPIRED: "expired",
  };

  return {
    productId: latestLine?.productId || subscriptionId,
    orderId: data.latestOrderId || null,
    status: statusMap[state] || "expired",
    expiryTime,
    rawState: state,
  };
}

// 1. Client sends Google Play purchaseToken after billing flow succeeds
app.post("/api/billing/verify-google", async (req, res) => {
  try {
    const { userId, purchaseToken, subscriptionId = "lernSchatz_monthly_15" } = req.body || {};
    const packageName = process.env.ANDROID_PACKAGE_NAME || "de.lernschatz.grundschule";
    if (!userId || !purchaseToken) {
      return res.status(400).json({ error: "userId and purchaseToken are required" });
    }

    const verified = await verifyGooglePlaySubscription(packageName, subscriptionId, purchaseToken);
    subscriptions.set(String(userId), {
      userId: String(userId),
      provider: "google_play",
      purchaseToken,
      ...verified,
      updatedAt: new Date().toISOString(),
    });

    return res.json({
      active: isSubscriptionActive(String(userId)),
      subscription: subscriptions.get(String(userId)),
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Verification failed" });
  }
});

// 2. Client checks authoritative subscription + quota state
app.get("/api/subscription/me", (req, res) => {
  const userId = String(req.query.userId || "anonymous");
  const sub = subscriptions.get(userId) || null;
  const quota = getQuota(userId);
  res.json({
    userId,
    active: isSubscriptionActive(userId),
    subscription: sub,
    quota,
  });
});

// 3. Real-time Developer Notifications (RTDN) via Google Cloud Pub/Sub push
app.post("/api/billing/rtdn", (req, res) => {
  const message = req.body?.message;
  if (!message?.data) {
    return res.status(400).json({ error: "Invalid Pub/Sub payload" });
  }
  const decoded = JSON.parse(Buffer.from(message.data, "base64").toString("utf8"));
  const token = decoded?.subscriptionNotification?.purchaseToken;
  const notifType = decoded?.subscriptionNotification?.notificationType;

  if (token) {
    for (const [uid, sub] of subscriptions.entries()) {
      if (sub.purchaseToken === token) {
        if ([3, 12, 13].includes(notifType)) {
          sub.status = "expired";
        } else if ([2, 4, 7].includes(notifType)) {
          sub.status = "active";
        }
        sub.updatedAt = new Date().toISOString();
        subscriptions.set(uid, sub);
      }
    }
  }
  return res.status(200).json({ received: true });
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`LernSchatz billing server listening on :${port}`));
