var adminmiddleware = (req,res,next)=>{
    var usertype=req.user.role
    console.log(usertype)
    if(usertype!=="admin"){
        return res.status(401).json({message:"only admin is allowed"})

    }
    next()
}
module.exports = adminmiddleware 