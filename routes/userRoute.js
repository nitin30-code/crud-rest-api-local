const express = require('express');
const router=express.Router();
module.exports = router;    
const userController=require('../controllers/userController');  

let users=[
    {
        id:1,
        name:"John Doe",
        email:"john.doe@example.com"    
    },
    {
        id:2,
        name:"Jane Smith",
        email:"jane@example.com"
    }
]

router.get("/profile",userController.getUsers);

router.post("/profile",userController.createUser);

router.put("/profile/:id",userController.updateUser);

router.delete("/profile/:id",userController.deleteUser);


// router.put("/profile/:id",(req,res)=>{
//     let id=req.params.id;
//     let updatedUser=req.body;
//     let find_user=users.find((uid)=>{
//             return uid.id==id;
//     })
//     if(find_user){
//         find_user.name=updatedUser.name;
//     }
//     res.json(users);
// })

// router.delete("/profile/:id",(req,res)=>{
//     let parameter_id=req.params.id;
//     let find_user=users.findIndex((uid)=>{
//         return uid.id==parameter_id;
//     })

//     if(find_user!=-1){
//         users.splice(find_user,1);
//     }
    
//     res.json(users);
// });