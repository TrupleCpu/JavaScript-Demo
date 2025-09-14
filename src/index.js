import express from "express";
import studentRoute from './rotues/route.js';


const app = express();
const PORT = 3000;

app.use(express.json());


app.use("/api/students", studentRoute);

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
