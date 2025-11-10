import mongoose from "mongoose"

const userSchema= new mongoose.Schema({

    userName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    password:{
        type:String,
        required:true
    },
    isverified:{
         type:Boolean,
         default:false
    },
    isloggedin:{
        type:Boolean,
        default:false
    },
    token:{
        type:String,
        default:null
    }
})

export default mongoose.model("People",userSchema)