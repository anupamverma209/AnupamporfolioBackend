const mongoose=require("mongoose");

const messageSchema =new mongoose.Schema({
    email:{
        type:String,
        required:true,
        trim:true,
    },
    name:{
        type:String,
        required:true,
    },
    message:{
        type:String,
        required:true,
    },subject:{
        type:String,
        required:true,
    }
});

module.exports=mongoose.model("Message",messageSchema);