const mongoose = require('mongoose');


async function connectDB(){

   


    try{
         await mongoose.connect(process.env.MONGO_URI)
         console.log("connected to DB")
    }catch(err){
        console.log("error aa gya db p", err);
        
    }
}
module.exports =connectDB;