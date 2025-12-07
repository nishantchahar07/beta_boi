import express from "express";
import dotenv from "dotenv";
import main  from "./aichat.js";
const app = express();
dotenv.config();
app.use(express.json());


const PORT = process.env.PORT || 5000;

app.post("/baat" , async (req , res) => {
   const {msg} =  req.body;

  const answer =   await main(msg);
    res.send(answer);


})

app.listen(PORT , () => {
    console.log("server is running on port " + PORT);
})

