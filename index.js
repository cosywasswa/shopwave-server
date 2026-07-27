import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import crypto from 'crypto';
import cookieParser from 'cookie-parser';
import usersRoutes from './routes/user-routes.js';
import productRouter from './routes/product-routes.js'
import categoriesRouter from './routes/category-routes.js'

const port = process.env.PORT || 5500;
const app = express();

//const random = crypto.randomBytes(64).toString('hex');
app.use(express.json())

app.use(cookieParser())

app.use(cors({
    origin: "*",
    allowedHeaders: "Content-Type, Authorization"
}))
app.use(bodyParser.urlencoded({extended: true}))

BigInt.prototype.toJSON = function () {
  return this.toString();
};

app.get("/", async(req, res)=>{
    res.status(200).json({message: "App working"})
})

app.use('/api/v1', usersRoutes)
app.use('/api/v1', productRouter)
app.use('/api/v1', categoriesRouter)



app.listen(port, ()=>{
    console.log(`App Listening at port ${port}`)
})
