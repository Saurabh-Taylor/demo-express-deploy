import http from "http";
import { config } from "dotenv";
config();

const PORT = process.env.PORT || 3000;

const app = http.createServer((req, res)=>{
    res.end("Hello World");
})


app.listen(PORT, ()=>{
    console.log("Server is listening on port 3000");
})
