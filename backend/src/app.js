import express from "express"
import cors from "cors"
import cookieparser from "cookie-parser"
import userrouter from './routs/useer.routs.js'
const app=express()
  
app.use(
    cors({
        origin : "*",
        credentials : true
    })
)
app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({extended : true, limit :"16kb"}))
app.use(express.static("public"))
app.use(cookieparser())
app.use('/user',userrouter);
// app.use('/', (req, res, next) => {
//   console.log("hi");
//   next(); // You need to call next() to pass control to the next middleware
// });



export default app