import express from "express";
import { ENV } from "./config/env.js";


const app = express();

app.get('/greet', (req, res)=>{
    res.send("Hello World");
})

app.listen(ENV.PORT, () => console.log("Server started at port:", ENV.PORT));
