
import dotenv from 'dotenv';
dotenv.config({
  path: './.env' // Make sure this path is correct
});
import app from './app.js'
import  connectDB from './Db/index.js'
connectDB().then(()=>{
    app.listen(8000,()=>{
    console.log("server runing  http://localhost:8000");
})
}).catch(()=>{
    console.log("some error has occured")
})


