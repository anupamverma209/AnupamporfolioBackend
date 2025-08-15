const Message=require("../models/message");

const createMessage = async (req, res) => {
  try {
    const{email,name,message,subject}=req.body;
    if(!email){
        return res.status(400).json({error:"Email is required"});
    }
    if(!name){
        return res.status(400).json({error:"Name is required"});
    }
    if(!message){
        return res.status(400).json({error:"Message is required"});
    }
    if(!subject){
        return res.status(400).json({error:"Subject is required"});
    }
    const newMessage = new Message({
        email,
        name,
        message,
        subject
    });
    await newMessage.save();
    res.status(201).json({ message: "Message created successfully" });

}catch(error){
    console.error("Error creating message:", error);
    res.status(500).json({ error: "Internal server error" });
}}

module.exports = createMessage;
