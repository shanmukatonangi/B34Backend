const express= require('express');
const app = express();

const usersdb=[
    {id:1, name:'Alice', age:30},
    {id:2, name:'Bob', age:25},
    {id:3, name:'Charlie', age:35},
];


app.get('/users',(req,res)=>{
    res.send(usersdb);
})

//loclahost:8888/users/bob
app.get('/users/:name',(req,res)=>{
    let username=req.params.name
    let user=usersdb.find(u=>u.name.toLowerCase()===username.toLowerCase());
    res.send(user?user:{message:'User not found'});



})
app.get('/',(req,res)=>{
    res.send('Welcome to the User API');
})

//post 

app.post('/users',(req,res)=>{
    let newUser={id:4, name:'David', age:28};
    usersdb.push(newUser);
    res.send({message:'User added',users:usersdb});
})

//delete
//localhot:8888/users/2
app.delete('/users/:id',(req,res)=>{
    let userId=parseInt(req.params.id);
    usersdb.splice(userId-1,1);
    res.send({message:'User deleted',users:usersdb});

})






app.listen(8888,()=>{
    console.log('Server is running on port 8888');
})

