const productModel=require("../model/Product");

exports.getProduct=async(req,res)=> {
    try {
        const products=await productModel.find();
        res.json(products);

    } catch (error) {
        console.error(error);
        res.status(500).json({error: "Internal Server Error"})
    }
}