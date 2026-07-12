const User=require("../model/user")

const createacc=async (req,res) => {
    try{
        const {name,email,password}=req.body
        const response=await User.create({name,email,password})
        res.json({
            message:`Account created successfully ${response.name}`,
            response
        })
    }
    catch(e){
        res.status(401).send("something went wrong :",e.message)
    }
}
const loginacc=async (req,res) => {
    try{
        const {email,password}=req.body
        const usercheck=await User.findOne({email})
        if (!usercheck){
            throw new Error("email no tfound")
        }
        res.send("successfully logged in")
}catch(e){
    res.status(404).send(e.message)
}
}
module.exports={createacc,loginacc}