import { getAccessToken } from "./_token.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { referenceId } = req.query;

  if (!referenceId) {
    return res.status(400).json({ error: "referenceId requis" });
  }

  try {
    const access_token = await getAccessToken();

    const statusRes = await fetch(
      `${process.env.MOMO_BASE_URL}/collection/v1_0/requesttopay/${referenceId}`,
      {
        headers: {
          Authorization: `Bearer ${access_token}`,
          "X-Target-Environment": process.env.MOMO_ENVIRONMENT,
          "Ocp-Apim-Subscription-Key": process.env.MOMO_SUBSCRIPTION_KEY,
        },
      }
    );

    const data = await statusRes.json();
    // status possible : PENDING | SUCCESSFUL | FAILED | REJECTED
    return res.status(200).json(data);
  } catch (err) {
    console.error("Status check error:", err);
    return res.status(500).json({ error: err.message });
  }
}
