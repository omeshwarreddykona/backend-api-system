import swaggerJSDoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Post Management",
      version: "1.0.0",
      description: "API documentation using Swagger",
    },
    servers: [
      {
        url: "http://localhost:4000",
      },
    ],
  },
apis: ["./routes/*.js", "./excelRoutes/*.js", "./swagger/*.js"]
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;