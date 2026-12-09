import express from "express";
import {
	addOrderItems,
	getAllOrders,
	getOrderById,
	getMyOrders,
	getOrdersByUser,
	getShippingOptions,
	updateOrder,
} from "./order.controller.js";
import {
	authorizePermission,
	checkUserActive,
	optionalVerifyToken,
	verifyToken,
} from "../auth/auth.middleware.js";

const orderRoutes = express.Router();

orderRoutes.get(
	// #swagger.tags = ['Orders']
	// #swagger.summary = 'Get shipping options'
	// #swagger.description = 'To fetch shipping options, you need to be an authenticated user.'
	// #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
	// #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
	// #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
	// #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
	"/orders/shipping-options", getShippingOptions);
orderRoutes.get(
	// #swagger.tags = ['Orders']
	// #swagger.summary = 'Get my orders'
	// #swagger.description = 'To fetch your orders, you need to be an authenticated user.'
	// #swagger.security = [{ "bearerAuth": [] }, { "cookieAuth": [] }]
	// #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
	// #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
	// #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
	// #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
	"/orders/mine",
	verifyToken,
	checkUserActive,
	authorizePermission("ORDER", "VIEW"),
	getMyOrders,
);
orderRoutes.get(
	// #swagger.tags = ['Orders']
	// #swagger.summary = 'Get orders by user'
	// #swagger.description = 'To fetch orders for a specific user, you need to be an authenticated user.'
	// #swagger.security = [{ "bearerAuth": [] }, { "cookieAuth": [] }]
	// #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
	// #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
	// #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
	// #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
	"/orders/user/:userId",
	verifyToken,
	checkUserActive,
	authorizePermission("ORDER", "READ"),
	getOrdersByUser,
);
orderRoutes.get(
	// #swagger.tags = ['Orders']
	// #swagger.summary = 'Get all orders'
	// #swagger.description = 'To fetch all orders, you need to be an authenticated user.'
	// #swagger.security = [{ "bearerAuth": [] }, { "cookieAuth": [] }]
	// #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
	// #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
	// #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
	// #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
	"/orders/",
	verifyToken,
	checkUserActive,
	authorizePermission("ORDER", "READ"),
	getAllOrders,
);
orderRoutes.get(
	// #swagger.tags = ['Orders']
	// #swagger.summary = 'Get order by ID'
	// #swagger.description = 'To fetch a specific order by its ID, you need to be an authenticated user.'
	// #swagger.security = [{ "bearerAuth": [] }, { "cookieAuth": [] }]
	// #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
	// #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
	// #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
	// #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
	"/orders/:id",
	verifyToken,
	checkUserActive,
	authorizePermission("ORDER", "READ"),
	getOrderById,
);
orderRoutes.put(
	// #swagger.tags = ['Orders']
	// #swagger.summary = 'Update order'
	// #swagger.description = 'To update an order, you need to be an authenticated user.'
	// #swagger.security = [{ "bearerAuth": [] }, { "cookieAuth": [] }]
	// #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
	// #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
	// #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
	// #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
	"/orders/:id",
	verifyToken,
	checkUserActive,
	authorizePermission("ORDER", "UPDATE"),
	updateOrder,
);
orderRoutes.post(
	// #swagger.tags = ['Orders']
	// #swagger.summary = 'Add order items'
	// #swagger.description = 'To add items to an order, you need to be an authenticated user.'
	// #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
	// #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
	// #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
	// #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
	"/orders/",
	optionalVerifyToken,
	addOrderItems
);

export default orderRoutes;