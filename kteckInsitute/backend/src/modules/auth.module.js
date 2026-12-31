import mongoose from 'mongoose'

const authSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        minLength:2,
        maxLength:30
    },
    email:{
        type:String,
        required:true,
        unique:true,
        minLength: 5,
        maxLength: 100,
    },
    number:{
        type:String,
        required:true

    },
    password:{
        type:String,
    },
    refreshToken:{
        type:String
    }
})

const userModel=new mongoose.model("users",authSchema)
 
export default userModel