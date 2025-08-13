import userModel from '../Model/model.usersignin.js'
import {createuser} from '../services/createuser.js'

async function loginusercontroller(req,res,next){
     console.log("the request body ",req.query);
     const {email,password}=req.query
     console.log("the request body ",req.query);
     const user=await userModel.findOne(
        {email:email}
     ).select("+password")
     if(!user){
          return res.status(400).json("user not registered")
     }
    const passwordcheck=await user.comparePassword(password)
    if(!passwordcheck){
        return  res.status(400).json("invalid password")
    }
    const token=await user.generateJWT();
    const options={
     httpOnly:true,
     secure:false
    }
    console.log("THe user insile the login backend ",user);
    res.cookie("authenticate",token,options);
    res.status(201).json({
      token,
      user:{
        "username":user.username,
        "email":email,
        "_id":user._id
      }
    })
}
async function registerusercontroller(req,res,next){
          const {username,email,password}=req.body
          console.log(req.body);
          const user=await userModel.findOne({email:email})
          console.log("The user "+user);
          if(user){
               return res.status(400).json("user already exist")
          }
          const userc=await createuser({username,email,password})
          const token=await userc.generateJWT()
          console.log("the token"+token);
          const options={
                httpOnly:true,
                secure:false
                     }
          res.status(201).cookie("authenticate",token,options).json({token,userc})
             
}
export {loginusercontroller,registerusercontroller};