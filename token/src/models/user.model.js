const e = require('express');
const moongoose =require('mongoose');

const userSchema =new moongoose.Schema({
    username:String,
    email:{
type:String,
unique:true},
    password:String

})
const usermodal = moongoose.model("user",userSchema)



module.exports=usermodal