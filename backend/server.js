const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const foodRoutes = require("./routes/foodRoutes");

app.use("/api/fooditem", foodRoutes);

app.listen(5000, () => {
  console.log("Server Running On Port 5000");
});