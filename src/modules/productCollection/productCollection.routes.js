import express from "express";
import { createProductCollection, deleteProductCollection, getAllProductCollection } from "./productCollection.controllers.js";
import { authorizePermission, checkUserActive, verifyToken } from "../auth/auth.middleware.js";

const productCollectionRoutes = express.Router()

productCollectionRoutes.post(
    // #swagger.tags = ['Product Collections']
    // #swagger.summary = 'Create product collection'
    // #swagger.description = 'To create a new product collection, you need to be an authenticated user with the appropriate permissions.'
    "/productcollection",   
    verifyToken,
    checkUserActive,
    authorizePermission("COLLECTION", "CREATE"), 
    createProductCollection
);

productCollectionRoutes.get(
    // #swagger.tags = ['Product Collections']
    // #swagger.summary = 'Get all product collections'
    // #swagger.description = 'To fetch all product collections, you need to be an authenticated user.'
    "/productcollection", 
    getAllProductCollection
);

productCollectionRoutes.delete(
    // #swagger.tags = ['Product Collections']
    // #swagger.summary = 'Delete product collection'
    // #swagger.description = 'To delete a product collection, you need to be an authenticated user with the appropriate permissions.'
    "/productcollection/delete/:id",
    verifyToken,
    checkUserActive,
    authorizePermission("COLLECTION", "DELETE"), 
    deleteProductCollection
);

export default productCollectionRoutes;