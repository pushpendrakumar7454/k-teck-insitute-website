import jwt from 'jsonwebtoken'
import { config } from '../config/config.js'

export const generateAccessToken=({userId})=>{
     return jwt.sign({userId},config.JWT_ACCESS_TOKEN,{expiresIn:"15m"})
}


export const generateRefreshToken=({userId})=>{
    return jwt.sign({userId},config.JWT_REFRESH_TOKEN,{expiresIn:"15d"})
}

export const readAccessToken=(accessToken)=>{
    return jwt.verify(accessToken,config.JWT_ACCESS_TOKEN)
}

export const readRefreshToken=(readRefreshToken)=>{
    return jwt.verify(readRefreshToken,config.JWT_REFRESH_TOKEN)
}