const http = require('http');
const express = require('express');

const app =express();
const server =http.createServer(app);

app.use(express.static("/public"));

app.get('/',(req,res)=>{
    return res.sendFile("./public/index.html");
})
const PORT = 9000;

server.listen(PORT, ()=> console.log(`Server started at port ${PORT}`))