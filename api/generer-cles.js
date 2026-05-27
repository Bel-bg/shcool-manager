// generer-cles.js
import crypto from 'crypto';

// 1. METS TA CLÉ PRIMAIRE ICI (Celle de ta capture d'écran)
const SUBSCRIPTION_KEY = "2b99015abc3d416897d106982f74e906"; 

const BASE_URL = "https://sandbox.momodeveloper.mtn.com";

async function genererMomoKeys() {
    // Étape A : Générer un API User (C'est un UUIDv4 que TU choisis)
    const apiUser = crypto.randomUUID();
    console.log(`\n1. [OK] API User généré localement : ${apiUser}`);

    try {
        // Étape B : Enregistrer cet API User auprès de MTN
        console.log("2. Enregistrement de l'API User chez MTN...");
        const registerResponse = await fetch(`${BASE_URL}/v1_0/apiuser`, {
            method: 'POST',
            headers: {
                'X-Reference-Id': apiUser,
                'Ocp-Apim-Subscription-Key': SUBSCRIPTION_KEY,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                // En sandbox, tu peux mettre localhost ou ton futur domaine Vercel (sans http://)
                providerCallbackHost: "localhost" 
            })
        });

        if (registerResponse.status !== 201) {
            const err = await registerResponse.text();
            throw new Error(`Erreur lors de la création de l'user : ${err}`);
        }
        console.log("   [OK] API User enregistré avec succès chez MTN.");

        // Étape C : Demander l'API Key associée à cet API User
        console.log("3. Demande de la Clé API (API Key)...");
        const keyResponse = await fetch(`${BASE_URL}/v1_0/apiuser/${apiUser}/apikey`, {
            method: 'POST',
            headers: {
                'Ocp-Apim-Subscription-Key': SUBSCRIPTION_KEY,
                'Content-Type': 'application/json'
            }
        });

        if (!keyResponse.ok) {
            const err = await keyResponse.text();
            throw new Error(`Erreur lors de la récupération de l'API Key : ${err}`);
        }

        const data = await keyResponse.json();
        const apiKey = data.apiKey;
        console.log("   [OK] Clé API récupérée.");

        // Étape D : Affichage du résultat final pour ton .env
        console.log("\n=================== TES CLÉS POUR TON .ENV ===================");
        console.log(`MOMO_API_USER=${apiUser}`);
        console.log(`MOMO_API_KEY=${apiKey}`);
        console.log("===============================================================\n");

    } catch (error) {
        console.error("\n❌ Le processus a échoué :", error.message);
    }
}

genererMomoKeys();