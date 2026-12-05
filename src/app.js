import "./config/env.js";
import express from "express";
import cors from "cors";
import cookieParser from 'cookie-parser';
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import productCollectionRoutes from "./routes/productCollectionRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import { APPLICATIONS } from "./config/applications.js";

export const app = express();

const allowedOrigins = Object.values(APPLICATIONS).map(({ origin }) => origin);

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);
app.use("/api/payment/webhook", express.raw({ type: "application/json" }));
app.use(express.json());
app.use(cookieParser());


app.use("/api/users", userRoutes);

app.use("/api/products", productRoutes);

app.use("/api/productcollection", productCollectionRoutes )

app.use("/api", authRoutes)

app.use("/api/orders", orderRoutes);
app.use("/api/payment", paymentRoutes);
