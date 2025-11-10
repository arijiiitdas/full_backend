import express from "express"  
import dotenv from'dotenv/config'
import { dbConnect } from "./src/config/dbConnect.js"
import userRoute from "./src/routes/userRoutes.js"



const app=express()
const port=process.env.PORT


dbConnect()
app.use(express.json())
app.use('/',userRoute)

app.listen(port,()=>{
    console.log(`My Server is on ${port}`)
})