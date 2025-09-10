const mongoose=require('mongoose');
mongoose.connect("mongodb://127.0.0.1:27017/Chat")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ Connection Error:", err));
  const chatSchema=new mongoose.Schema({
    from:String,
    message:String,
    to:String,
    datedAt:{type:Date,default:Date.now}
  })

  const Chat=mongoose.model('Chat',chatSchema);
  module.exports=Chat;

  