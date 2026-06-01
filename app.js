const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.json({
    TEST_SECRET: process.env.TEST_SECRET || "NOT_FOUND",
    CLIENT_ID: process.env.CLIENT_ID || "NOT_FOUND"
  });
});

const port = process.env.DATABRICKS_APP_PORT || 8000;

app.listen(port, () => {
  console.log(`Running on port ${port}`);
});
