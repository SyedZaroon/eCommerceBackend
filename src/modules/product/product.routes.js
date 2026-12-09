import express from "express";

import { uploadSingleImage } from "../../common/media/upload.middleware.js";
import {
  createProduct,
  deleteProduct,
  getAllProducts,
  getProductById,
  updateProduct,
} from "./product.controllers.js";
import {
  authorizePermission,
  checkUserActive,
  verifyToken,
} from "../auth/auth.middleware.js";

const productRoutes = express.Router();

productRoutes.get(
  // #swagger.tags = ['Products']
  // #swagger.summary = 'Get all items'
  // #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
  // #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
  // #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
  // #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
  "/products",
  getAllProducts,
);

productRoutes.get(
  // #swagger.tags = ['Products']
  // #swagger.summary = 'Product By ID'
  // #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
  // #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
  // #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
  // #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
  "/products/:id",
  getProductById,
);

productRoutes.post(
  // #swagger.tags = ['Products']
  // #swagger.summary = 'Create product'
  // #swagger.security = [{ "bearerAuth": [] }, { "cookieAuth": [] }]
  // #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
  // #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
  // #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
  // #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
  "/products",
  verifyToken,
  checkUserActive,
  authorizePermission("PRODUCTS", "CREATE"),
  uploadSingleImage,
  createProduct,
);
productRoutes.patch(
  // #swagger.tags = ['Products']
  // #swagger.summary = 'Delete product'
  // #swagger.security = [{ "bearerAuth": [] }, { "cookieAuth": [] }]
  // #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
  // #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
  // #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
  // #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
  "/products/update/:id",
  verifyToken,
  checkUserActive,
  authorizePermission("PRODUCTS", "UPDATE"),
  uploadSingleImage,
  updateProduct,
);

productRoutes.delete(
  // #swagger.tags = ['Products']
  // #swagger.summary = 'Delete product'
  // #swagger.description = 'To delete a product, you need to be an authenticated user with the appropriate permissions.'
  // #swagger.security = [{ "bearerAuth": [] }, { "cookieAuth": [] }]
  // #swagger.responses[200] = { schema: { $ref: '#/components/schemas/SuccessResponse' } }
  // #swagger.responses[400] = { schema: { $ref: '#/components/schemas/BadRequestResponse' } }
  // #swagger.responses[404] = { schema: { $ref: '#/components/schemas/NotFoundResponse' } }
  // #swagger.responses[500] = { schema: { $ref: '#/components/schemas/ServerErrorResponse' } }
  "/products/delete/:id",
  checkUserActive,
  verifyToken,
  authorizePermission("PRODUCTS", "DELETE"),
  deleteProduct,
);

export default productRoutes;
