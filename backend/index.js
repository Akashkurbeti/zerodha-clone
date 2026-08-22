require("dotenv").config();
const express = require("Express");
const mongoose= require("mongoose");
const bodyParser=require("body-parser");
const cors = require("cors");
const {HoldingsModel}= require("./model/HoldingsModel");
const {PositionsModel} =require("./model/PositionsModel");

const PORT = process.env.PORT || 3002;
const url= process.env.MONGO_URL;

const app=express();

app.use(cors());
app.use(bodyParser.json());

app.get("/allHoldings",async(req,res)=>{
let allHoldings = await HoldingsModel.find({});
res.json(allHoldings);
});

app.get("/allPositions",async(req,res)=>{
let allPositions = await PositionsModel.find({});
res.json(allPositions);
});

app.listen(3002, ()=>{
    console.log("25lpa loading");
    mongoose.connect(url);
    console.log("lets go 25lpa");
});