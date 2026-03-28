// require('dotenv').config();
// const app =require('./src/app.js');
// const mongoose=require('./src/db/db.js');


// connectdb();    

// app.listen(8080,()=>{
//     console.log("server is running");
// })
require('dotenv').config();

const app = require('./src/app.js');
const connectdb = require('./src/db/db.js'); 

connectdb();   // ✅ correct function call

app.listen(8080, () => {
    console.log("server is running");
});