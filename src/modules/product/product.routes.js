const express = require("express");
const controller = require("./product.controller");

const router = express.Router();

router.post("/", controller.createProduct);
router.get("/", controller.getProducts);
router.get("/:id", controller.getSingleProduct);
router.patch("/:id", controller.updateProduct);
router.delete("/:id", controller.deleteProduct);

module.exports = router;