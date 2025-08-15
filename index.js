const express = require("express");
const app = express();
const connectDB = require("./config/db");
const router = require("./routes/route");
const cors = require("cors");
require("dotenv").config();

app.use(cors());
const PORT = process.env.PORT || 3000;
connectDB();
app.use(express.json());
app.use("/api/v1", router);

app.listen(PORT, () => {
  console.log(`app run at port no ${PORT}`);
});
