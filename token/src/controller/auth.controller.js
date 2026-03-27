const usermodel = require('../models/user.model');
const jwt =require('jsonwebtoken');

async function register(req, res) {
    const { username, email, password } = req.body;


    const userfind =await usermodel.findOne({
        email
    })
    if(userfind){
        return res.status(400).json({
            message :"same usee h"
        })
    }

const user =await usermodel.create({ username,email,password});

const token =jwt.sign({id:user._id },process.env.JWT_SECRET)


res.cookie("token1",token)
res.status(201).json({
    message :"user tojken wla",user,token
})

}




module.exports = {register};