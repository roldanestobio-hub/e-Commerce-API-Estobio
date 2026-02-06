//[SECTION] Dependencies and Modules
const express = require("express");
const productController = require("../controllers/product");
const auth = require("../auth");

// Deconstruct the "auth" module so that we can simply store "verify" and "verifyAdmin" in their variables and reuse it in our routes.
const { verify, verifyAdmin } = auth;

//[SECTION] Routing Component
const router = express.Router();

//[SECTION] Route for creating a product
router.post("/", verify, verifyAdmin, productController.addProduct);

//[SECTION] Route for retrieving all product
router.get("/all", verify, verifyAdmin, productController.getAllProduct); 

//[SECTION] Route for retrieving all active product
router.get("/active", productController.getAllActive);

router.get("/allFeatured", productController.getAllFeatured)

//[SECTION] Route for retrieving specific product
router.get("/:productId", productController.getProduct);

//[SECTION] Route for updating a product (Admin)
// router.patch("/:productId", verify, verifyAdmin, productController.updateProduct);

router.patch("/:productId/isFeatured", verify, verifyAdmin, productController.getFeatured);

router.patch("/:productId/isUnFeatured", verify, verifyAdmin, productController.getUnFeatured)

//[SECTION] Route for updating a course (Admin)
router.patch("/:productId/update", verify, verifyAdmin, productController.updateProduct);

router.patch("/:productId/archive", verify, verifyAdmin, productController.archivedProduct);

router.patch("/:productId/activate", verify, verifyAdmin, productController.activateProduct);

router.post("/search-by-name", productController.getProductByName);

router.post("/search-by-price", productController.searchByPrice);

module.exports = router;