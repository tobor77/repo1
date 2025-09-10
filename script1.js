const express= require('express');
const mysql=require('mysql');
const path=require('path');
const app=express();

app.use(express.urlencoded());
const con=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'12345678',
    database:'db'
});

con.connect();
app.get('/',(req,res)=>{
    res.sendFile(path.join(__dirname,'dev.html'))
});

app.post('/login',(req,res)=>{
    con.query('insert into tb2 (name,email,password) values (?,?,?)',[req.body.name, req.body.email,req.body.password],
        ()=>{
            res.send('User saved');
        });
});

app.listen(3000);


