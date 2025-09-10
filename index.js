const express = require('express');
const app = express();
const port = 3000;
const mongoose = require('mongoose');
const path = require('path');
const Chat = require('./models/chat');
const methodOverride = require('method-override');

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/Chat")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ DB Error:", err));

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));  // 👈 allows PUT & DELETE

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Start server
app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});

// Home
app.get('/', (req, res) => {
  res.send('Hello World');
});

// Show all chats
app.get('/chats', async (req, res) => {
  let chats = await Chat.find();
  res.render('index', { chats });
});

// New chat form
app.get('/chats/new', (req, res) => {
  res.render('new');
});

// Create new chat
app.post('/chats', async (req, res) => {
  let { from, to, message } = req.body;
  let newChat = new Chat({ from, to, message });
  await newChat.save();
  res.redirect('/chats');
});

// Edit form
app.get('/chats/:id/edit', async (req, res) => {
  let { id } = req.params;
  let chat = await Chat.findById(id);
  res.render('edit', { chat });
});

// Update chat
app.put('/chats/:id', async (req, res) => {
  let { id } = req.params;
  let { from, to, message } = req.body;
  await Chat.findByIdAndUpdate(id, { from, to, message });
  res.redirect('/chats');
});

// Delete chat
app.delete('/chats/:id', async (req, res) => {
  let { id } = req.params;
  await Chat.findByIdAndDelete(id);
  res.redirect('/chats');
});
