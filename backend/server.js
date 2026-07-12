
const dns=require("dns");
dns.setServers(['8.8.8.8','8.8.4.4'])
const cors=require("cors");
const express=require("express");
const mongoose=require("mongoose");
require("dotenv").config();
const app=express();
app.use(cors());
const port=process.env.port || 5000;

app.use(express.json())

const {createacc,loginacc}=require("./controllers/user")


app.post("/signin",createacc)
app.post("/login",loginacc)
const {notes}=require("./controllers/notebook")
app.post("/create",notes)
const {getallnotes,updateNotebook,deleteNotebook}=require("./controllers/notebook")

app.get("/getallnotes",getallnotes)
app.put("/updatenotebook/:id", updateNotebook);
app.delete("/deletenotebook/:id", deleteNotebook);
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})
const{getallcartitems,createCart,clearCart}=require("./controllers/cart")
app.post("/addcart",createCart)
app.get("/cartitems",getallcartitems)
app.delete("/clearall",clearCart)


app.get("/",(req,res)=>{
    res.send("welcome to localhost")})

mongoose.connect(process.env.mongodb_url)
.then(()=>{console.log("MongoDB connected")})
.catch((err)=>{console.log("Error connecting to MongoDB:", err)})
