// mongodb+srv://ecom:ecom@cluster0.ydmvutf.mongodb.net/

const express = require('express');
const mongoose=require('mongoose');
const app = express();
const Product=require('./models/Productmodel');
const User=require('./models/Usermodel');

console.log(Product);

app.use(express.json());

main().catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb+srv://ecom:ecom@cluster0.ydmvutf.mongodb.net/');

 
}

app.post("/addproduct",async(req,res)=>{


let newProduct=await new Product(req.body).save();
res.send(newProduct);


})

app.get("/products",async(req,res)=>{
    let products=await Product.find();
    res.send(products); 
})

// localhost8989/product/Iphone 16 pro max
app.get("/product/:name",async(req,res)=>{
    let product=await Product.findOne({productname:req.params.name});
    res.send(product); 
})

app.get("/",(req,res)=>{
    res.send("welcome to ecom backend");
});

app.delete("/delete/:name",async(req,res)=>{
    let deletedProduct=await Product.findOneAndDelete({productname:req.params.name});
    res.send(deletedProduct);
});

app.patch("/update/:name",async(req,res)=>{
    let updatedProduct=await Product.findOneAndUpdate(
        {productname:req.params.name},
        {$set:req.body},
       
    );
    res.send(updatedProduct);
});

app.post("/register",async(req,res)=>{
    let newUser=await new User(req.body).save();
    res.send(newUser);
})


app.post("/login",async(req,res)=>{
    // let {email,password}=req.body;
    let details=req.body;
    let user=await User.findOne({email:details.email});
//     user={
//   "username":"Shanmukh",
//   "email":"shanmukh@gmail.com",
//   "password":"12345678",
//   "phone":"9183746673",
//   "address":"street abc city xyz"
// }
//     details={
//   "email":"shanmukh@gmail.com",
//   "password":"12345678"
  
// }
    if(!user){
        return res.status(400).send("User not found");
    }else{
        if(user.password!==details.password){
            return res.status(400).send("Invalid credentials");
        }else{
            return res.status(200).send("Login successful");
        }
    }

})



app.listen(8989,()=>{
    console.log("server is running at port 8989");
});
