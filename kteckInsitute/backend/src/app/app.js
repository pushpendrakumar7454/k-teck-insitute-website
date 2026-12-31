import express from 'express'
import cookieParsor from 'cookie-parser'
import morgan from 'morgan'

const app=express()
app.use(express.json())
app.use(cookieParsor())
app.use(margan("dev"))


app.use("/api/auth")



export default app