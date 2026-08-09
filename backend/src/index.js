import express from 'express';
import dotenv from 'dotenv'; 
import connectDB from './config/mongo.js';
import './config/redis.js';
import './config/firebase.js';
import authRouter from './routes/auth.routes.js';
import deviceRouter from './routes/device.routes.js';
import notificationRouter from './routes/notification.routes.js';
import './components/worker.js';
dotenv.config();



await connectDB();

const app = express();
app.use(express.json());

app.use('/auth',authRouter);
app.use('/device',deviceRouter);
app.use('/notification',notificationRouter);

app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port:${process.env.PORT}`)
})


