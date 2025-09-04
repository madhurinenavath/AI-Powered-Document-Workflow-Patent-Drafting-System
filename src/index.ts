import express from 'express'
import connectdb from './db';

const app = express();

connectdb();

app.get('/',(req:any,res:any)=>{
    res.send("ok");
});


app.listen(3001,()=>{
    console.log("server is running on http://localhost:3001")
});