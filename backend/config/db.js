import { neon } from "@neondatabase/serverless";
import dotenv from "dotenv";

dotenv.config();
//creates a SQL connection using our env variables
const{PGHOST,PGDATABASE,PGUSER,PGPASSWORD}=process.env;
export const sql=neon(
    `postgresql://${PGUSER}:${PGPASSWORD}@${PGHOST}/${PGDATABASE}`
)

//this sql function we export is used as a tagged templated literal, which allows to write sql QUERIES SAFELY
