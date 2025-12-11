const express=require("express");
const ProductRoute = require("./routes/ProductRoute");
const dotenv = require("dotenv");
const connectdb = require("./config/db");
connectdb();
dotenv.config();
const app=express();

app.use("/api",ProductRoute)
const PORT = process.env.PORT || 5000;
app.listen( PORT , () => {
    console.log(`Server is running on the ${PORT}`);
});