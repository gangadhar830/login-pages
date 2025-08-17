const UserModel = require("../Models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

 


 const signup= async (req,res)=>{
    try{
      const{name,email,password}=req.body;
      const user=await UserModel.findOne({email});
      if(user){
        return res.status(409).json({message:"user already exist",success:false});
      }
      else{
        const newUser=new UserModel({name,email,password});
        newUser.password=await bcrypt.hash(password,10);
        await newUser.save();
        return res.status(201).json({message:"user created successfully",success:true});
      }
    }
    catch(err){
       return res.status(500).json({message:"something went wrong",success:false});

    }
     
 }



 const login= async (req,res)=>{
    try{
      const{email,password}=req.body;
      const user=await UserModel.findOne({email});
      if(!user){
        return res.status(403).json({message:"Authentication failed email or password is incorrect",success:false});
      }
      const isPassequal=await bcrypt.compare(password,user.password);
      if(!isPassequal){
        return res.status(403).json({message:"Authentication failed email or password is incorrect",success:false});
      }
      const jwtToken=jwt.sign({email:user.email,_id:user._id},
                              process.env.JWT_SECRET,
                              {expiresIn:"24h"}
      );
     return res.status(200).json({message:"Login success",token:jwtToken,success:true,email,name:user.name});

    }
    catch(err){
       return  res.status(500).json({message:"something went wrong",success:false});

    }
     
 }
 module.exports={signup,login}