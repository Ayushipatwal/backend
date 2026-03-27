require('dotenv').config();
const app =require('./src/app.js');

const connectDB =require('./src/db/db.js');

connectDB();


console.log("ENV:", process.env.MONGO_URI);






app.listen(8080,()=>{
    console.log("server chal rha h");
    
})