const express = require("express");
const { SecretClient } = require("@azure/keyvault-secrets");
const { ClientSecretCredential } = require("@azure/identity");

const app = express();

async function getSecrets() {

    const credential = new ClientSecretCredential(
        process.env.TENANT_ID,
        process.env.CLIENT_ID,
        process.env.CLIENT_SECRET
    );

    const client = new SecretClient(
        process.env.KEY_VAULT_URL,
        credential
    );

    const cosmosKey = await client.getSecret("COSMOS-AUTH-KEY");
    const azureClientSecret = await client.getSecret("AZURE-CLIENT-SECRET");

    return {
        cosmosKey: cosmosKey.value,
        azureClientSecret: azureClientSecret.value
    };
}

app.get("/secret", async (req, res) => {

    try {

        const secrets = await getSecrets();

        res.json({
            success: true,
            cosmosKeyLength: secrets.cosmosKey.length,
            azureClientSecretLength: secrets.azureClientSecret.length
        });

    } catch (err) {

        res.json({
            success: false,
            error: err.message
        });

    }

});

app.listen(process.env.DATABRICKS_APP_PORT || 8000);
