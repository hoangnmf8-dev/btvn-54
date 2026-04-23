import express from "express";
import { postController } from "../controllers/post.controller";
const router = express.Router();

router.get("/posts", postController.getAll);
router.get("/posts/:id", postController.get);
router.post("/posts", postController.create);
router.put("/posts/:id", postController.update);
router.delete("/posts/:id", postController.delete);

export default router;