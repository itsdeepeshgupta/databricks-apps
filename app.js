const { DefaultAzureCredential } = require("@azure/identity");
const { SecretClient } = require("@azure/keyvault-secrets");

app.get("/secret", async (req, res) => {

  try {

    const credential = new DefaultAzureCredential();

    const client = new SecretClient(
      process.env.KEY_VAULT_URL,
      credential
    );

    const secret = await client.getSecret("test-secret");

    res.json({
      success: true,
      value: secret.value
    });

  } catch (err) {

    res.json({
      success: false,
      error: err.message
    });

  }

});
