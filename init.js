const mongoose = require('mongoose');
const Chat = require('./models/chat');

mongoose.connect("mongodb://127.0.0.1:27017/Chat")
  .then(() => {
    console.log("✅ MongoDB Connected");

    // Insert dummy data
  return Chat.insertMany([
  { from: "Alice", message: "Hi! How are you? How is everything?", to: "Bob" , datedAt: new Date()},
  { from: "Bob", message: "Hello! I am coming to Pakistan, do you need something?", to: "Alice", datedAt: new Date()},
  { from: "Charlie", message: "It is very important in today's world that you should have a skill to install data", to: "Alice", datedAt: new Date() },
  { from: "David", message: "Hey there!", to: "Eve", datedAt: new Date()},
  { from: "Eve", message: "Hi David!", to: "David", datedAt: new Date()}
]);

  })
  .then((docs) => {
    console.log("✅ Dummy data inserted:");
    console.log(docs);   // 👉 will print the inserted documents
    mongoose.connection.close();
  })
  .catch(err => console.error("❌ Error:", err));


  