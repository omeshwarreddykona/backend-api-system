    import express from "express";
    import verifyUser from "../middlware/auth.js";
    import excelController from "../controller/excelController.js";


    const excelrouter = express.Router();


    excelrouter.get("/empty",verifyUser(),excelController.emptyExcelDownload);
    excelrouter.get('/userDocument',verifyUser(),excelController.userExcelDocument);
    excelrouter.get("/postExcelDocument",verifyUser(),excelController.PostExcelDocument);
    excelrouter.get("/like-Export",verifyUser(),excelController.likeExcelDocument);



    export default excelrouter;