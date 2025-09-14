const express =  require('express');
const cookieParser=require('cookie-parser')

const app = express();

require("dotenv").config();

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cookieParser());

require("./config/database").connect()

// route import and mount 
const user = require("./routes/user");
const courseroutes=require('./routes/courseroute');
const orderroutes=require('./routes/orderroutes');

app.use("/api/v1/auth",user);
app.use("/api/v1/course",courseroutes);
app.use("/api/v1/order",orderroutes)

// Activate 
app.listen(PORT,() => {
    console.log("Server Run at ",PORT);
})

app.get("/", (req,res) => {
    res.send("<h1>Auth App</h1>")
});