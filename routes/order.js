const express = require("express");
const orderController = require("../controllers/order");
const auth = require("../auth");

const { verify, verifyAdmin } = auth;

const router = express.Router();



router.post("/checkout", verify, orderController.createOrder);

router.get("/my-orders", verify, orderController.retrieveUserOrder);

router.get("/all-orders", verify, verifyAdmin ,orderController.retrieveAllOrder);


module.exports = router;