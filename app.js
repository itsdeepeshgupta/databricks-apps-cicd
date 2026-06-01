const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.json({
        CLIENT_ID: process.env.CLIENT_ID || "NOT_FOUND",
        SECRET_EXISTS: process.env.TEST_SECRET ? "YES" : "NO"
    });
});

const port = process.env.DATABRICKS_APP_PORT || 8000;

app.listen(port, () => {
    console.log(`Running on ${port}`);
});
