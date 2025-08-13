import userModel from '../Model/model.usersignin.js'
async function  createuser({username,email,password}){
    if(!username,!email,!password){
        throw new Error("all the credintial required")
    }
    const user=await userModel.create({
        username:username,
        email:email,
        password:password
    })
    return user
}
export {createuser}