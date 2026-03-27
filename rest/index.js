// const express = require("express");
// const app = express();
// const port = 8080;
// const path = require("path")
// app.use(express.urlencoded({
//     extended: true
// }));
// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "view"));

// let posts = [{
//         username: "apmnacoollege",
//         content: "i lovecode"
//     },
//     {
//         username: "llege",
//         content : "i lovecode"
//     },
//     {
//         username: "apmna",
//         content: "i love jjcode"
//     },
// ];


// app.set(express.static(path.join(__dirname, "public")));
// app.get("/posts", (req, res) => {
//     res.render("index.ejs",{posts})
// });
// app.listen(port, () => {
//     console.log("listen to port:8080")
// })








 const express = require("express");
 const mongoose =require("mongoose");
const notemodel =require("./notes/note.model.js")
 async function connectDB() {
    await mongoose.connect("mongodb+srv://backend:qwertyuiop@backemd.pw0bsbg.mongodb.net/heavnly")
    console.log("connected to DB")
 }
 connectDB()

const app = express();
const port = 8080;

// const notes=[]
// middlewares
app.use(express.json())
// app.post("/notes", (req, res)=>{
//     // console.log(req.body)
//     notes.push(req.body)

//     res.status(201).json({
//         message:"nottttttttttt"
//     })
// });

// mongodb wala h

// app.get('/notes', (req, res)=>{
//     res.status(200).json({
//         Message:"msg mil gya frontebd p",
//         notes:notes
//     })
// });

// app.delete('/notes/:id',(req , res)=>{
// const id = req.params.id
// delete notes[id]
// res.status(200).json({
//     message:"im deleted"
// })
// })
// app.patch('/notes/:id', (req, res)=>{
//     const id=req.params.id
//     const description = req.body.description
//     notes[id].description = description
//     res.status(200).json({
//         message:"update hi gya hu"
//     })
// })
// ;

// MOngodB wala h
app.post("/notes", async(req,res)=>{
const data = req.body;
  await notemodel.create({
    title:data.title,
    description:data.description
})
res.status(201).json({
    message:"im aserver created by mondb"
})
})


app.get("/notes", async (req, res)=>{

    const notes = await notemodel.find()

res.status(201).json({
    message:"i m a get method",
    notes:notes

})

})








 app.listen(port, () => {
         console.log("listen to port:8080")
 })
