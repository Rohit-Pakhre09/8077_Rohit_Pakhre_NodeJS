import express from "express";
import { addManager, deleteManager, getAllManagers, multipleDelete, updateManager } from "../controllers/manager.controller.js";
import { verifyJWT } from "../middleware/verifyJWT.middleware.js";

const router = express.Router();

router.get("/", getAllManagers);
router.post("add", verifyJWT, addManager);
router.put("/update/:id", verifyJWT, updateManager);
router.delete("/delete/:id", verifyJWT, deleteManager);
router.delete("/deleteAll/:id", verifyJWT, multipleDelete);

export default router;