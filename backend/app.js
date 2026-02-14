const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3500;

app.use(express.json())
app.use(cors())



app.listen(PORT, ()=>{
    console.log("Server started")
})