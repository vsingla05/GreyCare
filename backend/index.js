import express from 'express';
import connectDB from './ConnectDB.js';
import cookieParser from 'cookie-parser';
import userRoutes from './routes/userRoutes.js'
import dotenv from 'dotenv'
import connectDb from './ConnectDB.js';
dotenv.config()

const app = express();
const port = 3000

connectDB();

app.use(express.json());        
app.use(express.urlencoded({ extended: true })); 
app.use(cookieParser());       

app.use('/api/v1/user', userRoutes)

app.listen(port, () => console.log(`Server started on http://localhost:${port}`));
