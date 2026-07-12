const notebook=require("../model/Notebook")
const notes=async (req,res)=>{
try{
    const {imageid,name,author,price}=req.body
    response=await notebook.create({imageid,name,author,price})
        res.send("notebook is created successfully")
          
    } catch(e){
    res.status(401).send("e.message")
}
}
const getallnotes=async(req,res)=>{
    try{
        const allnotesbooks=await notebook.find()
        res.send(allnotesbooks)
    }catch(e){
        res.status(401).send(e.message)
    }
}
const updateNotebook=async(req,res)=>{
    try{
        const id=req.params.id
        const {imageid,name,author,price}=req.body
        
        const response=await notebook.findByIdAndUpdate({_id:id},{imageid,name,author,price},{new:true})
        res.send(response)
    }catch(e){
        res.status(401).send(e.message)
    }
}
const deleteNotebook=async(req,res)=>{
    try{
        const id=req.params.id
        const response=await notebook.findByIdAndDelete({_id:id})
        
        if(!response){
            res.status(401).send("notebook is not found")
        }
        res.send("notebook is deleted successfully")
    }catch(e){
        res.status(401).send(e.message)
    }
}
module.exports={notes,getallnotes,updateNotebook,deleteNotebook}
