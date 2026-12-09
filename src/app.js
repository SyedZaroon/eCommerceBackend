import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import fs from "node:fs";
import swaggerUi from "swagger-ui-express";
import { APPLICATIONS } from "./config/applications.js";
import authRoutes from "./modules/auth/auth.routes.js";
import userRoutes from "./modules/user/user.routes.js";
import productRoutes from "./modules/product/product.routes.js";
import productCollectionRoutes from "./modules/productCollection/productCollection.routes.js";
import orderRoutes from "./modules/order/order.routes.js";
import paymentRoutes from "./modules/payment/payment.routes.js";

export const app = express();

const allowedOrigins = Object.values(APPLICATIONS).map(({ origin }) => origin);

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);

// Raw body webhook middleware must stay before express.json()
app.use("/api/payment/webhook", express.raw({ type: "application/json" }));
app.use(express.json());
app.use(cookieParser());

// Serve Swagger UI only if generated spec exists
const swaggerPath = new URL("./docs/swagger-output.json", import.meta.url);
if (fs.existsSync(swaggerPath)) {
  const swaggerDocument = JSON.parse(fs.readFileSync(swaggerPath, "utf-8"));
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
}

app.use("/api", userRoutes);
app.use("/api", productRoutes);
app.use("/api", productCollectionRoutes);
app.use("/api", authRoutes);
app.use("/api", orderRoutes);
app.use("/api", paymentRoutes);