import express from "express";
import cors from "cors"
import { RedisClient} from "redis"

const app = express();
app.use(cors());

app.get("/stream",  async  (req, res) => {
    res.header("content-type", "text/event-stream");
    res.header("connection", "keep-alive");

    const redisClient = new RedisClient({"url": "redis://localhost:6379"});
    await redisClient.connect();

    await redisClient.subscribe("notifications", (message) => {
        res.write(`event: evento\ndata: ${message}\n\n`);
    })
})

app.listen(8080, ()=>{
    console.log("Listening on port 8080!");
});

