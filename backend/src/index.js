import express from "express";
import cors from "cors";
import UserRoute from "./routes/UserRoute.js";

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

app.use('/users', UserRoute);

app.listen(port, () => {
    console.log(`Server runnning on port ${port}`);
})