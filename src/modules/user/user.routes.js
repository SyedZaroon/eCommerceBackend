import express from "express";
import {
  createUser,
  deleteUser,
  getAllUsers,
  updateUser,
} from "./user.controllers.js";
import { authorizePermission, checkUserActive, verifyToken } from "../auth/auth.middleware.js";

const userRoutes = express.Router();

userRoutes.post(
  // #swagger.tags = ['Users']
  // #swagger.summary = 'Add user'
  // #swagger.description = 'To add users in the database, you need to be an admin or have the appropriate permissions.'
  // #swagger.security = [{ "bearerAuth": [] }, { "cookieAuth": [] }]
  // #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
  // #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
  // #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
  // #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
  "/users",
  verifyToken,
  checkUserActive,
  authorizePermission("USER", "CREATE"),
  createUser,
);

userRoutes.get(
  // #swagger.tags = ['Users']
  // #swagger.summary = 'Get all users'
  // #swagger.description = 'To fetch all users from the database, you need to be an admin or have the appropriate permissions.'
  // #swagger.security = [{ "bearerAuth": [] }, { "cookieAuth": [] }]
  // #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
  // #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
  // #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
  // #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
  "/users",
  verifyToken,
  checkUserActive,
  authorizePermission("USER", "READ"),
  getAllUsers,
);

userRoutes.delete(
  // #swagger.tags = ['Users']
  // #swagger.summary = 'Get all users'
  // #swagger.description = 'To delete a user from the database, you need to be an admin or have the appropriate permissions.'
  // #swagger.security = [{ "bearerAuth": [] }, { "cookieAuth": [] }]
  // #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
  // #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
  // #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
  // #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
  "/users/delete/:id",
  verifyToken,
  checkUserActive,
  authorizePermission("USER", "DELETE"),
  deleteUser,
);

userRoutes.patch(
  // #swagger.tags = ['Users']
  // #swagger.summary = 'Get all users'
  // #swagger.description = 'To update a user in the database, you need to be an admin or have the appropriate permissions.'
  // #swagger.security = [{ "bearerAuth": [] }, { "cookieAuth": [] }]
  // #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
  // #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
  // #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
  // #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
  "/users/update/:id",
  verifyToken,
  checkUserActive,
  authorizePermission("USER", "UPDATE"),
  updateUser,
);

export default userRoutes;
