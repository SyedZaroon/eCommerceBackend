import express from "express";
import {
	getStripeOrderConfirmation,
	handleStripeWebhook,
	initiatePayment,
} from "./payment.controller.js";

const paymentRoutes = express.Router();

// POST /api/payment/initiate
paymentRoutes.post(
	// #swagger.tags = ['Payments']
	// #swagger.summary = 'Initiate payment'
	// #swagger.description = 'To initiate a payment, you need to be an authenticated user.'
	// #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
	// #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
	// #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
	// #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
	"/payment/initiate", initiatePayment);
paymentRoutes.get(
	// #swagger.tags = ['Payments']
	// #swagger.summary = 'Get payment confirmation'
	// #swagger.description = 'To fetch payment confirmation, you need to be an authenticated user.'
	// #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
	// #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
	// #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
	// #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
	"/payment/confirmation", getStripeOrderConfirmation);
paymentRoutes.post(
	// #swagger.tags = ['Payments']
	// #swagger.summary = 'Handle Stripe webhook'
	// #swagger.description = 'To handle Stripe webhook events, you need to be an authenticated user.'
	// #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
	// #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
	// #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
	// #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
	"/payment/webhook", handleStripeWebhook);

export default paymentRoutes; 