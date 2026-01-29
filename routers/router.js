import express from "express"
import controller from "../controllers/controller.js"

const router = express.Router()

// INDEX
router.get("/", controller.index);

// SHOW
router.get("/:id", controller.show);

// DESTROY
router.delete("/:id", controller.destroy);

export default router;
