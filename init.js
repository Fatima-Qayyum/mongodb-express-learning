const mongoose = require('mongoose');
const Chat = require('./models/chat');

mongoose.connect("mongodb://127.0.0.1:27017/Chat")
  .then(() => {
    console.log("✅ MongoDB Connected");

    // Insert dummy data
    return Chat.insertMany([
      { from: "Alice", message: "Hi!", to: "Bob" },
      { from: "Bob", message: "Hello!", to: "Alice" },
      { from: "Charlie", message: "Good morning!", to: "Alice" }
    ]);
  })
  .then((docs) => {
    console.log("✅ Dummy data inserted:");
    console.log(docs);   // 👉 will print the inserted documents
    mongoose.connection.close();
  })
  .catch(err => console.error("❌ Error:", err));
