import express from 'express'
import cookieParsor from 'cookie-parser'
import morgan from 'morgan'
import authRouter from '../route/auth.route.js'


const app=express()
app.use(express.json())
app.use(cookieParsor())
app.use(morgan("dev"))


app.use("/api/auth",authRouter)



export default app