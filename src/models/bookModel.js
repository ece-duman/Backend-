const mongoose =require("mongoose")


bookSchema = new mongoose.Schema(
    {
    name: {
        type:String,
        required:true, //zorunlu alan 
        trim: true  //gereksiz boşukları siler
    },

    author: {
        type:String,
        required:true, //zorunlu alan 
        trim: true  //gereksiz boşukları siler
    },
    price: {
        type:Number,
        required:true, //zorunlu alan 
        min:0
    },
    
},
    { collection:"Book", timestamps: true }
)
const book=mongoose.model("Book",bookSchema)
module.exports=book
    
