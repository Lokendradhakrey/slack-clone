import express from "express";
import { ENV } from "./config/env.js";
import { connectDB } from "./config/db.js";


const app = express();

app.get('/greet', (req, res)=>{
    res.send("Hello World");
})

app.listen(ENV.PORT, () => {
    console.log("Server started at port:", ENV.PORT);
    connectDB();
});


// lokendradhakrey00_db_user --> user

// D0GXS5dGwD5zskhy  --> pass
