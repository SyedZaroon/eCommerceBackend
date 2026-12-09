import express from "express";

import {
    alreadylogedin,
    loginUser,
    logoutUser,
    registerCustomer,
    updateAccount,
} from "./auth.controllers.js";
import { checkUserActive, verifyToken } from "./auth.middleware.js";

const authRoutes = express.Router();

authRoutes.post(
    // #swagger.tags = ['Auth']
    // #swagger.summary = 'Login user'
    // #swagger.description = 'To access the system, you need to provide valid credentials and be an active user.'
    // #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
    // #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
    // #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
    // #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
    "/login", loginUser
);
authRoutes.post(
    // #swagger.tags = ['Auth']
    // #swagger.summary = 'Logout user'
    // #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
    // #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
    // #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
    // #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
    "/logout", logoutUser);
authRoutes.post(
    // #swagger.tags = ['Auth']
    // #swagger.summary = 'Register customer'
    // #swagger.description = 'To register as a new customer, you need to provide valid information.'
    // #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
    // #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
    // #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
    // #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
    "/register", registerCustomer);

authRoutes.patch(
    // #swagger.tags = ['Auth']
    // #swagger.summary = 'Update account'
    // #swagger.description = 'To update your account information, you need to be an authenticated user.'
    // #swagger.security = [{ "bearerAuth": [] }, { "cookieAuth": [] }]
    // #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
    // #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
    // #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
    // #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
    "/account", verifyToken, checkUserActive, updateAccount);
authRoutes.get(
    // #swagger.tags = ['Auth']
    // #swagger.summary = 'Get user profile'
    // #swagger.description = 'To fetch your user profile, you need to be an authenticated user.'
    // #swagger.security = [{ "bearerAuth": [] }, { "cookieAuth": [] }]
    // #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
    // #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
    // #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
    // #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
    "/me", verifyToken, checkUserActive, alreadylogedin)

export default authRoutes;

