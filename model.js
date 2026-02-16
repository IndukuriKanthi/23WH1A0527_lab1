const mongoose = require("mongoose");
const stuSchema = new mongoose.Schema({
    StudentID : {type:String,required:true,unique:true},
    name : {type:String,required:true},
    email : {type:String,required:true,constains:'@'},
    department : {type:String,required:true}
});
module.exports = mongoose.model("Student",stuSchema);