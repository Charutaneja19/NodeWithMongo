const express = require('express');
const app = express();
const userRouter = require('./routes/users');
const {connectMongoDB} = require('./connection');

const PORT = 8000;

//activating middleware in case of Post request
app.use(express.urlencoded({ extended: false }));

connectMongoDB('mongodb://127.0.0.1:27017/mydb').then(()=> console.log("Mongo DB Conencted"));

app.use('/users',userRouter);

app.listen(PORT, () => { console.log("Project 1 started") });

// localhost:8000/users/allUser
// localhost:8000/users/getUserById
// localhost:8000/admin/stocks



