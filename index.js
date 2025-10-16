require("dotenv").config()
var express = require("express")
var cors = require("cors")
var app = express()
app.use(express.json())
var connectToDatabase = require("./database/db")
connectToDatabase()
var usreroute = require("./routes/register-route")
var homeroute = require("./routes/home-route")
var adminroute = require("./routes/admin-route")
app.use("/api/auth",usreroute)
app.use("/api/welcome",homeroute)
app.use("/api/welcome",adminroute)
app.use(cors())
var PORT = process.env.PORT || 5000
app.listen(PORT,()=>{
    console.log("The server is running");
})

