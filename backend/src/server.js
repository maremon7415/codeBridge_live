import express from "express";
import { env } from "./lib/env.js";
import { connectDB } from "./lib/db.js";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import mongoSanitize from "express-mongo-sanitize";
import xss from "xss-clean";
import hpp from "hpp";
import morgan from "morgan";
import { serve } from "inngest/express";
import { functions, inngest } from "./lib/inngest.js";
import { clerkMiddleware } from "@clerk/express";
import chatRoutes from "./routes/chatRoutes.js";
import sessionRoutes from "./routes/sessionRoutes.js";
import pistonRoute from "./routes/pistonRoute.js";

const app = express();

// Security & Parsing middleware
if (env.node === "production") {
  app.set("trust proxy", 1); // if behind a proxy like nginx
}

app.use(helmet());
app.use(mongoSanitize());
app.use(xss());
app.use(hpp());
app.use(express.json({ limit: "10kb" }));

// CORS - only allow configured client
app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
  })
);

// Rate limiting
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
});
app.use(globalLimiter);

// Logging
if (env.node !== "production") app.use(morgan("dev"));

app.use(clerkMiddleware());

app.get("/", (req, res) => {
  res.send("Api is working");
});

// Routes
app.use("/api/chat", chatRoutes);
app.use("/api/sessions", sessionRoutes);
app.use("/api/execute", pistonRoute);

// Inngest Route
app.use("/api/inngest", serve({ client: inngest, functions }));

// Health check
app.get("/health", (req, res) => res.status(200).json({ status: "ok" }));

// Centralized Error Handler
app.use((err, req, res, next) => {
  console.error("Server error:", err);
  const status = err.status || 500;
  const message = status === 500 ? "Internal Server Error" : err.message;
  res.status(status).json({ error: message });
});

// Start Server with graceful shutdown
let server;
const startServer = async () => {
  try {
    await connectDB();
    server = app.listen(env.port, () =>
      console.log(`Server is running on http://localhost:${env.port}`)
    );
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1);
  }
};

const gracefulShutdown = async (signal) => {
  console.log(`Received ${signal}. Shutting down gracefully...`);
  try {
    server && (await server.close());
    // close DB connection
    await (await import("mongoose")).disconnect();
    console.log("Shutdown complete.");
    process.exit(0);
  } catch (err) {
    console.error("Error during shutdown:", err);
    process.exit(1);
  }
};

process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
process.on("SIGINT", () => gracefulShutdown("SIGINT"));

startServer();
