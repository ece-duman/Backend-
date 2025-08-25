
const express=require("express")
const router=express.Router()
const bookController=require("../controllers/bookController")
const auth = require("../middleware/auth");

router.use(auth);
router.post ("/book",bookController.bookAdd)
router.get("/books", bookController.list);
router.put("/book/:id",bookController.bookupdate)
router.delete("/book/:id",bookController.bookDelete)


module.exports=router;
