import express from "express";
import initRouter from "./routes/index";
import cors from "cors";
const app = express();
app.use(cors());
app.use(express.json());
app.use(initRouter);
app.listen(3100, () => {
  console.log("Đang chạy với cổng 3000");
})