const express=require('express');
const app=express();
const port=3000;
const mongoose = require('mongoose');
const path=require('path');
const chat=require('./models/chat');
app.use(express.json());

app.set('views', path.join(__dirname, 'views'));

app.set('view engine','ejs');

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
})
app.get('/',(req,res)=>{
    res.send('Hello World');
});

