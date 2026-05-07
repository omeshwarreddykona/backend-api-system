import express from "express";
import multer from "multer";
import postManagementController from "../controller/postManagementController.js";
import verifyUser from "../middlware/auth.js";

const router = express.Router();

const filestorage = multer.diskStorage({
    destination:(req,file,cb) =>{
        cb(null,"./uploads")
    },
    filename:(req,file,cb)=>{
        cb(null, Date.now()+file.originalname)
    }
}); 

const upload = multer({ storage:filestorage});

router.post('/post-upload',verifyUser(),upload.single("post"),postManagementController.uploadImage);

router.post("/create-post",verifyUser(),postManagementController.createPost);
router.get("/get-all-post",verifyUser(),postManagementController.fetchAllPost);
router.delete("/delete-post/:id",verifyUser(),postManagementController.deletePost);
router.post("/reaction",verifyUser(),postManagementController.addReaction);


router.post("/comment",verifyUser(),postManagementController.addcomments);
router.get("/get-comment/:post_id",verifyUser(),postManagementController.getAllComments);
router.delete("/delete-comment/:id",verifyUser(),postManagementController.deleteComments);
export default router;