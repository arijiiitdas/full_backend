import userSchema from "../models/userSchema.js"
import bcrypt from "bcrypt"

export const registor = async (req, res) => {
    try {
        const { userName, email, password } = req.body

        const existing=await userSchema.findOne({
            email:email
        })

        if(existing){
            return res.status(401).json({
                success:false,
                message:"user already exist"
            })
        }
       const hashedpassword= await bcrypt.hash(password,10)

       const user=userSchema.create({
        userName,email,password:hashedpassword
       })
      return res.status(202).json({
        success:true,
        message:"User register successfully",
        data:userName
      })

    } catch (error) {
return res.status(500).json({
    success:false,
    message:error.message
})
    }
}