import { getAccessToken } from "./_token.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { phone, amount, externalId } = req.body;

  if (!phone || !amount || !externalId) {
    return res.status(400).json({ error: "phone, amount et externalId sont requis" });
  }

  try {
    const access_token = await getAccessToken();
    const referenceId = crypto.randomUUID();

    const payRes = await fetch(
      `${process.env.MOMO_BASE_URL}/collection/v1_0/requesttopay`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${access_token}`,
          "X-Reference-Id": referenceId,
          "X-Target-Environment": process.env.MOMO_ENVIRONMENT,
          "Ocp-Apim-Subscription-Key": process.env.MOMO_SUBSCRIPTION_KEY,
          "Content-Type": "application/json",
          // Décommente en prod avec ton URL Vercel :
          // "X-Callback-Url": `${process.env.APP_URL}/api/callback`,
        },
        body: JSON.stringify({
          amount: String(amount),
          currency: "XOF",
          externalId: String(externalId),
          payer: {
            partyIdType: "MSISDN",
            partyId: String(phone), // format : 22961xxxxxx
          },
          payerMessage: "Paiement en ligne",
          payeeNote: `Commande ${externalId}`,
        }),
      }
    );

    if (!payRes.ok) {
      const err = await payRes.text();
      return res.status(payRes.status).json({ error: err });
    }

    // MTN renvoie 202 Accepted (pas de body)
    return res.status(202).json({ referenceId, status: "pending" });
  } catch (err) {
    console.error("MoMo pay error:", err);
    return res.status(500).json({ error: err.message });
  }
}
