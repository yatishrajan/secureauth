

import mongoose from "mongoose";
// import { DB_NAME } from "../constants.js";



const connectDB= async () =>{
    try{
        const connectionInstance=await mongoose.connect(
            'mongodb+srv://yatishrajan:suhaag%4010@cluster0.aqavzyu.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0')
        console.log(`\n MongoDB connected ! DB host:  ${connectionInstance.connection.host}`)
    }
    catch(error){
        console.log("MongoDB Connection error",error)
        process.exit(1)
    }

}


export default connectDB