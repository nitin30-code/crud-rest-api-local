let users = [
  {
    id: 1,
    name: "John",
    email: "john@example.com",
  },
];

exports.getUsers = (req, res) => {
   res.json(users);

};

exports.createUser = (req,res)=>{
    const newuser=req.body;
    users.push(newuser);;
    res.json(users);

}

exports.updateUser=(req,res)=>{
    let param_id=req.params.id;
    let find_user=users.find((c_id)=>{
        return c_id.id==param_id;
    })

    if(find_user){
        find_user.name=req.body.name;
        find_user.email=req.body.email;
    }

    res.json(users);
}

exports.deleteUser=(req,res)=>{
    let param_id=req.params.id;
    let find_id=users.findIndex((c_id)=>{
        return c_id.id == param_id;

    })

    if(find_id){
        users.splice(find_id,1);
 
    }

    res.json(users);

}