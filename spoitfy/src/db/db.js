const mongoose =require('mongoose');
async function connectdb() {
    try{
        await  mongoose.connect(process.env.MONGO_URL)
        console.log("coonect to db")
    }
    catch(err){
        console.log("error is coming",err)
    }
}
module.exports=connectdb;