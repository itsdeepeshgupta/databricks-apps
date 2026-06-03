const express = require("express");
const https = require("https");

const app = express();

app.get("/", (req, res) => {
  res.send("App Running");
});

app.get("/kvtest", async (req, res) => {

  const url = process.env.KEY_VAULT_URL;

  if (!url) {
    return res.json({
      success: false,
      error: "KEY_VAULT_URL not set"
    });
  }

  try {

    https.get(url, (response) => {

      res.json({
        success: true,
        statusCode: response.statusCode
      });

    }).on("error", (err) => {

      res.json({
        success: false,
        error: err.message
      });

    });

  } catch (err) {

    res.json({
      success: false,
      error: err.message
    });

  }

});

app.listen(process.env.DATABRICKS_APP_PORT || 8000);
