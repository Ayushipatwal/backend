const express =require('express');
const authcontroller =require('../controller/auth.controller')
 const jwt =require('jsonwebtoken');

const router =express.Router();

router.post ('/register',authcontroller.register);
router.get("/test",(req,res) =>{
    console.log("cookies", req.cookies);
    res.json({
        message:"testing cookie",
        cookies:req.cookies
    })

})

router.post("/create",(req, res)=>{

const token= req.cookies.token;
if(!token){
    return res.status(401).json({
        message:"token nahi "
    })
}
try{
    jwt.verify(token, process.env.JWT_SECERT)
}catch(err){
    return res.status(401).json({
        message:"token is inavaild"
    })
}

res.send("token mil")

})

module.exports=router;