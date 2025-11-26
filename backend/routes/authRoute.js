import express from 'express';
import { logout, signIn, signUp } from '../controllers/authControllers.js';



const authRoute=express.Router();

authRoute.post('/signup',signUp);
authRoute.post('/signin',signIn);
authRoute.post('/logout',logout);

export default authRoute;