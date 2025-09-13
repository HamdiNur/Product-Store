import expres from "express";
import { createProduct, deleteProduct, getAllProduct, getProduct, updateProduct } from "../controllers/productController.js";

const router= expres.Router();

router.get("/",getAllProduct);
router.post("/",createProduct);
router.get("/:id",getProduct);
router.put("/:id",updateProduct);
router.delete("/:id",deleteProduct);



export default router;