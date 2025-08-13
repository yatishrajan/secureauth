import { Router } from "express";
import {loginusercontroller,registerusercontroller} from '../Controller/usercontroller.js'
const userrouter=Router();
userrouter.post('/signup',registerusercontroller);
userrouter.get('/login',loginusercontroller);

export default userrouter;