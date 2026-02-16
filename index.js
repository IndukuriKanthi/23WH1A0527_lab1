const express = require("express");
const mongoose = require("mongoose");
const route = require("./routes");
const app = express();
mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
    .then(() => console.log("DB Connected"))
    .catch(err => console.log(err));
app.use(express.json());
app.use("/api",route);
app.listen(3000,() => {
    console.log("Server running in port 3000");
});