import express from 'express'
import userRoutes from './routes/userRoutes.js'
import connectDB from './config/db.js';
import errorHandler from './middleware/errorMidleware.js';

import dotenv from 'dotenv';
dotenv.config();

const app = express();

app.use(express.json());

app.use("/api/users", userRoutes);

app.use(errorHandler)

connectDB();

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});