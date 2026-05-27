// api/check-status.js

export default async function handler(req, res) {
    const { transactionId } = req.query;

    if (!transactionId) {
        return res.status(400).json({ error: 'Le paramètre transactionId est requis' });
    }

    try {
        const baseUrl = process.env.MOMO_TARGET_ENVIRONMENT === 'production'
            ? 'https://proxy.momodeveloper.mtn.com'
            : 'https://sandbox.momodeveloper.mtn.com';

        // 1. On récupère d'abord un token frais
        const authHeader = Buffer.from(`${process.env.MOMO_API_USER}:${process.env.MOMO_API_KEY}`).toString('base64');
        const tokenResponse = await fetch(`${baseUrl}/collection/token/`, {
            method: 'POST',
            headers: {
                'Authorization': `Basic ${authHeader}`,
                'Ocp-Apim-Subscription-Key': process.env.MOMO_SUBSCRIPTION_KEY
            }
        });
        const { access_token } = await tokenResponse.json();

        // 2. On interroge MTN sur l'état de cette transaction précise
        const statusResponse = await fetch(`${baseUrl}/collection/v1_0/requesttopay/${transactionId}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${access_token}`,
                'X-Target-Environment': process.env.MOMO_TARGET_ENVIRONMENT,
                'Ocp-Apim-Subscription-Key': process.env.MOMO_SUBSCRIPTION_KEY
            }
        });

        if (!statusResponse.ok) {
            return res.status(statusResponse.status).json({ error: "Impossible de récupérer le statut" });
        }

        const data = await statusResponse.json();

        // data.status contiendra : 'PENDING' (en attente), 'SUCCESSFUL' (payé) ou 'FAILED' (annulé/refusé)
        return res.status(200).json({
            status: data.status,
            reason: data.reason || null
        });

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}