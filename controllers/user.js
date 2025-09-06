const Users=require('../models/users');

async function handleGetAllUsers(req, res) {
    const users = await Users.find({});
    res.json(users);
}

async function handleGetUserById(req, res) {
   const user = await Users.findById(req.params.id);
   console.log("user is ",user);
   if(!user){
    return res.status(404).json({ error:"user not founf"});
   }
   return res.json(user);
}

async function handleUpdateUserById(req,res){
    const user = await Users.findByIdAndUpdate(req.params.id,{lastName:"Changed"});
    console.log("user is ",user);
    if(!user){
     return res.status(404).json({ error:"user not founf"});
    }
    return res.json(user);
}

async function handleDeleteUserById(req,res){
    const user = await Users.findByIdAndDelete(req.params.id);
    res.json({msg:"Success"});
}

async function handleCreateNewUser(req,res){
    const body=req.body;
    if(!body || !body.firstName || !body.lastName || !body.email || !body.gender || !body.jobTitle){
            return res.status(400).json({msg:"All fields are required"});
    } 
    const result=await Users.create({
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        gender: body.gender,
        jobTitle: body.jobTitle
    })
    console.log(result);
    res.status(201).json({msg:"Success", id:result._id});
}

module.exports = {
    handleGetAllUsers,
    handleGetUserById,
    handleUpdateUserById,
    handleDeleteUserById,
    handleCreateNewUser
}