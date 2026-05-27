export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body = req.body;
    console.log("MoMo callback reçu:", JSON.stringify(body, null, 2));

    const { referenceId, status, financialTransactionId } = body;

    if (status === "SUCCESSFUL") {
      // ✅ Paiement confirmé
      // TODO: mettre à jour ta DB ici avec referenceId + financialTransactionId
      console.log(`✅ Paiement réussi — ref: ${referenceId}, txId: ${financialTransactionId}`);
    } else if (status === "FAILED") {
      // ❌ Paiement échoué
      console.log(`❌ Paiement échoué — ref: ${referenceId}`);
      // TODO: notifier l'utilisateur / annuler la commande
    } else if (status === "REJECTED") {
      // 🚫 Refusé par l'utilisateur
      console.log(`🚫 Paiement rejeté — ref: ${referenceId}`);
    }

    // MTN attend un 200 pour confirmer la réception
    return res.status(200).json({ received: true });
  } catch (err) {
    console.error("Callback error:", err);
    return res.status(500).json({ error: err.message });
  }
}
