
const express = require("express")
const app=express()
require("dotenv").config()
require("./src/config/databaseConnection")
const port =process.env.PORT||3000
const authRouter = require("./src/routers/authRouter");
const bookRouter=require("./src/routers/bookRouter")


app.use(express.json())  //requestlerimin bodysini okyabilmesi için
app.use("/api", authRouter)
app.use("/api",bookRouter)



app.get("/",(req,res)=>{
    res.send("hoşgeldiniz")
})
app.listen(port,()=>{
    console.log(`Server  ${port} portundan baslatildi`);
} )