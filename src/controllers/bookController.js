
const book = require("../models/bookModel")

const bookAdd =async(req,res)=>{
    console.log(req.body);
    try {
        const bookAdd=new book(req.body)
        await bookAdd.save()
        .then(()=>{
            return res.status(201).json(bookAdd) //kayıt yaptığımız kısmı dönecek 
        })
        .catch((err)=>{
            return res.status(404).json({
                success: false,
                message:"kayıt oluşturulurken hata oluştu :" + err
            })
        })
    } catch (err) {
        return res.status(500).json({  //sunucu hatası olduğu için 500 
            success:false,
            message:"kayıt oluşturulmadı"
        })
        
    }
}
const list = async (req, res) => {
  try {
    const { author } = req.query;                     
    const filter = author ? { author: new RegExp(author, "i") } : {}; 

    const items = await book.find(filter);
    return res.status(200).json({
      success: true,
      data: items,
    });
  } catch (error) {
    return res.status(500).json({
      message: "kitap listesi getirilemedi!",
    });
  }
};
const bookupdate=async(req,res)=>{
    const { id}=req.params
    try {
        const bookupdate =await book.findByIdAndUpdate(id,req.body)
        if(bookupdate){
          return res.status(200).json({
            success:true,
            message:"güncellendi"
        })
        
    }
       else return res.status(500).json({
        success:false,
        message:"kitap güncellenmedi"
       })
        
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:"kitap güncellenmedi!"


        })
        
    }
   
} 

const bookDelete =async(req,res)=>{
     const { id}=req.params
    try {
        const bookDelete =await book.findByIdAndDelete(id,req.body)
        if(bookDelete){
          return res.status(200).json({
            success:true,
            message:"silindi"
        })
        
    }
       else return res.status(500).json({
        success:false,
        message:"kitap silinmedi"
       })
        
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:"kitap silinmedi!"


        })
        
    }

}
module.exports ={
    bookAdd,
    list,
    bookupdate,
    bookDelete
}