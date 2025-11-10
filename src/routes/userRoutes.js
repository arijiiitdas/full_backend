import express from "express";
import { registor } from "../controllers/userControllers.js";

const userRoute=express.Router()

userRoute.post("/register",registor)

export default userRoute