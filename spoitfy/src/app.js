const cookieParser = require("cookie-parser");
const express =require("express");

const authroute =require('./routes/auth.route.js');
const app =express();
app.use(express.json());

app.use(cookieParser());

app.use("/api/auth",authroute);
module.exports=app;