// require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);
const express = require("express")
const ejs = require("ejs")
const app = express()
const dotenv=require("dotenv")
const cors= require("cors")
const path = require("path")
const mongoose = require("mongoose")
dotenv.config()
app.set("view engine", "ejs")
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(cors())

const UserRouter = require("./routes/user.routes")
const connectDB = require("./database/connectDb")
app.use("/api/v1", UserRouter)


const URI=process.env.DB_URI
mongoose.connect(URI)
.then(()=>{
    console.log("Database connected successfully");
    
})
.catch((err)=>{
    console.log("error connecting to database", err);
    
})










//creating a request, syntax
// app.get(path, callback)
app.get("/", (request, response)=>{
    response.send("Application working fine")
})

app.get("/student", (req, res)=>{
    let studentObj={
        fullname:"Lagbaja something",
        complexion:"Dark",
        age:16,
        height:"6ft"
    }
    res.send(studentObj)
})

const students = [
    {
        fullname: "Lagbaja Something",
        complexion: "Dark",
        age: 16,
        height: "6ft"
    },
    {
        fullname: "Adaeze Okafor",
        complexion: "Fair",
        age: 17,
        height: "5.6ft"
    },
    {
        fullname: "Tunde Bakare",
        complexion: "Dark",
        age: 15,
        height: "5.8ft"
    },
    {
        fullname: "Chiamaka Eze",
        complexion: "Medium",
        age: 18,
        height: "5.5ft"
    },
    {
        fullname: "Emeka Nwosu",
        complexion: "Dark",
        age: 16,
        height: "6.1ft"
    },
    {
        fullname: "Fatima Ahmed",
        complexion: "Fair",
        age: 17,
        height: "5.4ft"
    },
    {
        fullname: "Olumide Adeyemi",
        complexion: "Medium",
        age: 19,
        height: "6.2ft"
    },
    {
        fullname: "Ngozi Ibe",
        complexion: "Dark",
        age: 16,
        height: "5.7ft"
    },
    {
        fullname: "Ibrahim Musa",
        complexion: "Fair",
        age: 15,
        height: "5.9ft"
    },
    {
        fullname: "Blessing Ogun",
        complexion: "Medium",
        age: 18,
        height: "5.6ft"
    }
];
app.get("/students", (req, res)=>{
    res.send(students)
})



app.get("/file", (req, res)=>{
    console.log("something");
    console.log(__dirname);
    let dir = path.join(__dirname, "index.html")
    res.sendFile(dir)
 
})

app.get("/indexejs", (req, res)=>{
    let gender= "female"
    res.render("index", {gender})
})

app.get("/allStudents", (req, res)=>{
    res.render("allStudents", {students})
})

app.post("/deleteStudent/:id", (req, res)=>{
    console.log(req.params);
    // const id = req.params.id
    const{id}=req.params
    students.splice(id, 1)

    res.render("allStudents", {students})
    
})

app.get("/addStudent", (req, res)=>{
    res.render("addStudent")
})

app.post("/addStudent", (req, res)=>{
    console.log("I am working");

   console.log( req.body);
   students.push(req.body)
   res.render("allstudents", {students})
   
    
})
//CRUD - Create, Read, Delete, Update

app.get("/editStudent/:id", (req, res)=>{
    const {id}=req.params
    res.render("editStudent")
})

app.post("/editStudent/:id", (req, res)=>{
    const{id}=req.params


    students.splice(id, 1, req.body)

    res.render("allStudents",{students} )
})




//creation of server
// app.listen(port, callback)
app.listen(process.env.PORT, (err)=>{
    if(err){
        console.log("Cannot start server at this time");
        
    }else{
        console.log(`server started on port ${process.env.PORT}`);
        
    }
})


module.exports=async(req, res)=>{
    await connectDB()
    return app(req, res)
}