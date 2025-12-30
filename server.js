const express = require('express');
const dotenv = require('dotenv').config();
const app = express();
app.use(express.json());
const errorHandler = require('./middlewares/errorHandler');
const port = process.env.PORT || 5000; //object containing environment varriable
const connectDB = require('./config/dbconnection');
connectDB();
app.use(express.json()); //middleware to parse json data

app.use("/api/contacts",require('./routes/contactRoutes'));
app.use("/api/users",require('./routes/userRoutes'));
 
app.use(errorHandler);

app.listen(port, () => {
    console.log(`Server is running on localhost :${port}`);
}); 