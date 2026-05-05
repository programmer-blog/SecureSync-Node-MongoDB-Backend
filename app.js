const express = require('express');
const dotenv = require('dotenv');
dotenv.config();
const connectDB = require('./database/connectDB').connectDB;
const userRouter = require('./routes/userRoutes');
const taskRouter = require('./routes/taskRoutes');

const app = express();
app.use(express.json());
app.use(userRouter);
app.use(taskRouter);

connectDB();

app.get('/', (req, res) => {
    res.send('Welcome to the home page');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log('Server is up on port ' + PORT);
});
