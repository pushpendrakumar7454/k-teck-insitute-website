import userModel from "../modules/auth.module.js"
import bycrpt from 'bcryptjs'


const authRegisterController=async(req,res)=>{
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

     

    } catch (error) {
        return res.status(500).json({
            message:"internal server error"
        })
    }
}