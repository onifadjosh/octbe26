const express = require("express")
const { registerUser, fetchUsers, loginUser, getUser } = require("../controllers/user.controller")
const verifyAuth = require("../middleware/auth.middleware")

const router= express.Router()

router.post("/register", registerUser)
router.get("/getUsers",verifyAuth, fetchUsers)
router.post("/login", loginUser)
router.get("/getUser/:id", getUser)

module.exports=router