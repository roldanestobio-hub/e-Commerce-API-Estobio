const express = require("express");
const userController = require("../controllers/user");

const { verify, verifyAdmin } = require("../auth");

const router = express.Router();

router.post("/register", userController.registerUser);

router.post("/login", userController.loginUser);

router.get("/details", verify, userController.getProfile);

router.get("/allDetails", verify, verifyAdmin, userController.getAllProfile)

router.patch('/:id/set-as-admin', verify, verifyAdmin, userController.updateUserAsAdmin);

router.patch('/:id/set-as-user', verify, verifyAdmin, userController.updateUserAsUser);

router.patch('/update-password', verify, userController.resetPassword);

module.exports = router;
