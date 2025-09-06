const express = require('express');
const router=express.Router();
const {handleGetAllUsers, handleGetUserById, handleUpdateUserById, handleDeleteUserById, handleCreateNewUser} = require("../controllers/user");

//Routes
router.get('/', handleGetAllUsers);
router.post('/', handleCreateNewUser);

// router.get('/:id',handleGetUserById);
// router.patch('/:id',handleUpdateUserById);
// router.delete('/:id',handleDeleteUserById);

router.route('/:id')
    .get(handleGetUserById)
    .patch(handleUpdateUserById)
    .delete(handleDeleteUserById);

module.exports = router;

//Before implementation of controller
//Routes
// router.get('/', async (req, res) => {
//     try {
//         const users = await User.find({});
//         res.json(users);
//     } catch (error) {
//         res.status(500).json({ error: error.message });
//     }
// });

// router.post('/', async (req, res) => {
//     const body=req.body;
//     if(!body || !body.firstName || !body.lastName || !body.email || !body.gender || !body.jobTitle){
//             return res.status(400).json({msg:"All fields are required"});
//     } 
//     const result=await User.create({
//         firstName: body.firstName,
//         lastName: body.lastName,
//         email: body.email,
//         gender: body.gender,
//         jobTitle: body.jobTitle
//     })
//     console.log(result);
//     res.status(201).json({msg:"Success"});
    
// });

// router.route('/:id').get(async (req, res) => {
//    const user = await User.findById(req.params.id);
//    console.log("user is ",user);
//    if(!user){
//     return res.status(404).json({ error:"user not founf"});
//    }
//    return res.json(user);
// }).patch(async (req, res) => {
//     const user = await User.findByIdAndUpdate(req.params.id,{lastName:"Changed"});
//     console.log("user is ",user);
//     if(!user){
//      return res.status(404).json({ error:"user not founf"});
//     }
//     return res.json(user);
// }).delete(async (req, res) => {
//     const user = await User.findByIdAndDelete(req.params.id);
//     res.json({msg:"Success"});
// });

// module.exports = router;