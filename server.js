const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("public"));

// DB CONNECT
mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

// MODELS
const User = require("./models/User");
const Chat = require("./models/Chat");
const Attendance = require("./models/Attendance");
const Assignment = require("./models/Assignment");

// ROUTES

// LOGIN
app.post("/login", async(req,res)=>{
let {name,role} = req.body;

let user = await User.findOne({name});
if(!user){
user = await User.create({name,role});
}
res.json(user);
});

// CHAT
app.post("/chat", async(req,res)=>{
let chat = await Chat.create(req.body);
res.json(chat);
});

app.get("/chat", async(req,res)=>{
let chats = await Chat.find();
res.json(chats);
});

// ATTENDANCE
app.post("/attendance", async(req,res)=>{
let att = await Attendance.create(req.body);
res.json(att);
});

app.get("/attendance", async(req,res)=>{
let data = await Attendance.find();
res.json(data);
});

// ASSIGNMENT
app.post("/assignment", async(req,res)=>{
let assign = await Assignment.create(req.body);
res.json(assign);
});

app.get("/assignment", async(req,res)=>{
let data = await Assignment.find();
res.json(data);
});

// START SERVER
app.listen(process.env.PORT, ()=>{
console.log("Server running on port " + process.env.PORT);
});