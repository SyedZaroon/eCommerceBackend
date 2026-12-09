import mongoose from "mongoose";

export const paymentSchema = new mongoose.Schema(
  {
    transactionId: String,
    gatewayReference: String,
    gatewayResponse: {
      eventId: String,
      eventType: String,
      responseCode: String,
      paymentStatus: String,
      currency: String,
      amount: Number,
    },
    paidAt: Date,
  },
  { _id: false },
);