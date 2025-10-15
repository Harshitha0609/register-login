var express = require("express")
var authMiddleware = require("../middleware/auth-middleware")
var adminmiddleware = require("../middleware/admin-middleware")

var router = express.Router()

router.get("/admin",authMiddleware,adminmiddleware,(req,res)=>{
    res.json({message:"welcome to the admin page"})
})
module.exports=router