const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const config = require("./config");
const routes = require("./routes");
const ApiResponse = require("./utils/apiResponse");

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: config.corsOrigin,
    credentials: true,
  })
);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

app.get("/api/health", (_req, res) => {
  ApiResponse.success(res, { status: "ok", uptime: process.uptime() }, "Server is running");
});

app.use("/api", routes);

app.use((_req, res) => {
  ApiResponse.error(res, "Route not found", 404);
});

app.use((err, _req, res, _next) => {
  console.error(err.stack);
  ApiResponse.error(
    res,
    config.nodeEnv === "development" ? err.message : "Something went wrong",
    err.statusCode || 500
  );
});

module.exports = app;
