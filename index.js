const express= require('express');
const userroute=require('./routes/userRoute');
const app=express();
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Server Ruing");
})

app.use("/users", userroute);

app.listen(3000,()=>{
    console.log("Server running on port 3000");
})