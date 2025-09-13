import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors"
import dotenv from "dotenv"
import productRoutes from "./routes/productRoute.js"
import { sql } from "./config/db.js";
dotenv.config()
const app=express();
const PORT=process.env.PORT
console.log(PORT)

app.use(express.json());
app.use(cors())
app.use(helmet())  //helmet is a secuirty middleware that helps you protect your app by setting various HTTP headers

app.use(morgan("dev")); //log the request

app.use("/api/products",productRoutes )

async function initDB() {
  try {
    await sql `
    CREATE TABLE IF NOT EXISTS products(
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    image Varchar(255) NOT NULL,
    price Decimal(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    `;
    console.log("Database initalized successfuly")
    
  } catch (error) {
    console.log("error InigalDB",error)
    
  }
  
}

initDB().then(()=>{

  app.listen(PORT,()=>{
      console.log("Server is running on port "+ PORT)
  });
})
