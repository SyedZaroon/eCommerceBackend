import swaggerAutogen from "swagger-autogen";

const doc = {
  openapi: "3.0.0",
  info: {
    title: "eCommerce API",
    description: "API documentation for modular Express backend",
    version: "1.0.0",
  },
  servers: [
    {
      url: process.env.SWAGGER_SERVER_URL || "http://localhost:5000",
      description: "API Server",
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
      cookieAuth: {
        type: "apiKey",
        in: "cookie",
        name: "token",
      },
    },
    schemas: {
      SuccessResponse: {
        success: true,
        message: "Operation completed successfully",
        data: {},
      },
      BadRequestResponse: {
        success: false,
        message: "Validation or bad request error",
      },
      UnauthorizedResponse: {
        success: false,
        message: "Unauthorized: please login first",
      },
      ForbiddenResponse: {
        success: false,
        message: "Forbidden: insufficient permissions",
      },
      NotFoundResponse: {
        success: false,
        message: "Resource not found",
      },
      ServerErrorResponse: {
        success: false,
        message: "Internal server error",
      },
    },
  },
  tags: [
    { name: "Auth", description: "Authentication & token management" },
    { name: "Users", description: "User profile & account management" },
    { name: "Products", description: "Product management" },
    { name: "Product Collections", description: "Categories & collections" },
    { name: "Orders", description: "Order creation & tracking" },
    { name: "Payments", description: "Payment & webhooks" },
  ],
};

const outputFile = "./src/docs/swagger-output.json";
const routes = ["./src/app.js"];

swaggerAutogen({ openapi: "3.0.0" })(outputFile, routes, doc);