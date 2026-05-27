// api/payer.js
import crypto from 'crypto';

export default async function handler(req, res) {
    // On autorise uniquement les requêtes POST
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Méthode non autorisée' });
    }

    const { telephone, amount } = req.body;
    const finalAmount = amount || "5000"; // Montant par défaut si non spécifié

    if (!telephone) {
        return res.status(400).json({ error: 'Le numéro MTN est requis (format: 229XXXXXXXX)' });
    }

    try {
        const baseUrl = process.env.MOMO_TARGET_ENVIRONMENT === 'production'
            ? 'https://proxy.momodeveloper.mtn.com'
            : 'https://sandbox.momodeveloper.mtn.com';

        // ÉTAPE 1 : Récupération du Token d'accès (valable 1h)
        const authHeader = Buffer.from(`${process.env.MOMO_API_USER}:${process.env.MOMO_API_KEY}`).toString('base64');
        
        const tokenResponse = await fetch(`${baseUrl}/collection/token/`, {
            method: 'POST',
            headers: {
                'Authorization': `Basic ${authHeader}`,
                'Ocp-Apim-Subscription-Key': process.env.MOMO_SUBSCRIPTION_KEY
            }
        });

        if (!tokenResponse.ok) {
            const errorText = await tokenResponse.text();
            throw new Error(`Échec génération Token: ${errorText}`);
        }

        const { access_token } = await tokenResponse.json();

        // ÉTAPE 2 : Envoi de la demande de paiement (Request to Pay)
        const transactionId = crypto.randomUUID(); // Génère un X-Reference-Id unique pour ce paiement

        const payResponse = await fetch(`${baseUrl}/collection/v1_0/requesttopay`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${access_token}`,
                'X-Reference-Id': transactionId,
                'X-Target-Environment': process.env.MOMO_TARGET_ENVIRONMENT,
                'Ocp-Apim-Subscription-Key': process.env.MOMO_SUBSCRIPTION_KEY,
                'Content-Type': 'application/json'
                // 'X-Callback-Url': 'https://ton-domaine.vercel.app/api/callback' <-- Optionnel si tu configures les webhooks
            },
            body: JSON.stringify({
                amount: finalAmount,
                currency: "EUR",
                externalId: Math.floor(100000 + Math.random() * 900000).toString(), // ID unique pour ton système
                payer: {
                    partyIdType: "MSISDN",
                    partyId: telephone
                },
                payerMessage: "Paiement de votre commande",
                payeeNote: "Merci pour votre achat"
            })
        });

        // MTN répond 202 Accepted quand le push USSD est envoyé sur le téléphone
        if (payResponse.status === 202) {
            return res.status(200).json({
                success: true,
                message: "Push USSD envoyé au téléphone !",
                transactionId: transactionId // Tu renvoies cet ID au frontend pour qu'il puisse vérifier le statut
            });
        } else {
            const errorText = await payResponse.text();
            throw new Error(`Échec RequestToPay: ${errorText}`);
        }

    } catch (error) {
        console.error("Erreur MoMo:", error.message);
        return res.status(500).json({ error: error.message });
    }
}