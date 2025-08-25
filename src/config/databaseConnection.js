
const mongoose=require("mongoose")
mongoose.connect(process.env.MONGO_CONNECTION_STRING,{ useNewUrlParser: true, useUnifiedTopology: true })

.then(()=>{
    console.log("veri tabanına bağlandı")
})
.catch((err)=>{
    console.log("veritabanına bağlanamadı:" +err)
})