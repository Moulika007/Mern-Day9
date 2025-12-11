const express=require("express");
const { getProduct } = require("../controller/productController");
const router=express.Router();

router.get("/product",getProduct)
module.exports=router;