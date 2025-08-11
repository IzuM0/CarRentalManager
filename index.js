const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const connectDB = require('./src/config/cardb');
const userRouter = require('./src/routes/user.routes');
const carRouter = require('./src/routes/cars.routes');


dotenv.config();
const app = express();

app.use(express.json())
app.use(morgan('dev'))
const PORT = process.env.PORT || 5000;

app.get('/', (req,res)=>{
    res.send('hello')
})

app.use('/api/users', userRouter);
app.use('/api/cars', carRouter);



app.listen(PORT, async () => {
    await connectDB();
    console.log(`Server is running on port http://localhost:${PORT}`);
});