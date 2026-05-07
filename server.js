import express from "express";
import router from "./routes/routes.js";
import ConnectDB from "./database/db.js";
import cors from "cors";
import logger from "./middlware/logger.js";
import excelrouter from "./routes/excelRoutes.js";
import swaggerSpec from "./middlware/swagger.js";
import swaggerUi from "swagger-ui-express";
import { config } from 'dotenv';
config();

const port = process.env.PORT || 4000;
const app = express();
app.use(logger);
app.use(cors({
  origin: "*",
  exposedHeaders: ["total_count", "total_pages", "current_page", "limit"]
}));

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

ConnectDB();

app.use("/uploads",express.static("uploads"))
app.use('/',router);
app.use('/',excelrouter)

// app.use((err, req, res, next) => {
//   if (err instanceof multer.MulterError) {
//     if (err.code === "LIMIT_FILE_SIZE") {
//       return res.status(400).json({
//         success: false,
//         message: "File size should be less than 2MB"
//       });
//     }

//     return res.status(400).json({
//       success: false,
//       message: err.message
//     });
//   }

//   if (err) {
//     return res.status(500).json({
//       success: false,
//       message: err.message
//     });
//   }

//   next();
// });


app.listen(port,()=>{
    console.log("server is running in port 4000")
})