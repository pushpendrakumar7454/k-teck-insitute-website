import userModel from "../modules/auth.module.js"
import bycrpt from 'bcryptjs'
import { generateAccessToken, generateRefreshToken } from "../utils/auth.utilis.js"


export const authRegisterController=async(req,res)=>{
    try {
        
    const{name,email,password,number}=req.body
    
    const allreadyzExistEmail=await userModel.findOne({email})

    if(allreadyzExistEmail){
        return res.status(400).json({
            message:"Email allready exist"
        })
    }

     const hashPassword=await bycrpt.hash(password,6)

     const user=await userModel.create({
        name,
        email,
        password:hashPassword,
        number
     })

     const accessToken=generateAccessToken({userId:user._id})
     const refreshToken=generateRefreshToken({userId:user._id})

     res.cookie("refreshToken",refreshToken,{httpOnly:tue})
     
     await userModel.findByIdAndUpdate(user._id,{refreshToken})


     res.status(200).json({
        message:"user register succefully",
        data:{
            user:{
                name:user.name,
                email:user.email,
                number:user.number
            },
            accessToken
        }
     })

    } catch (error) {
        return res.status(500).json({
            message:"internal server error"
        })
    }
}