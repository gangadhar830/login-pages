const  express=require('express');//to create server
const app=express();//to intialize server
const bodyParser=require('body-parser');
const cors=require('cors');
const router=require('./Routes/AuthRouter');
require('dotenv').config();//to  use .env file
require('./Models/db');

const PORT=process.env.PORT|| 8080;
app.get('/ping',(req,res)=>{
    res.send('pong');
})
app.use(bodyParser.json());
app.use(cors());
app.use('/auth',router);
app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
})