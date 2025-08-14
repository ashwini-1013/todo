require('dotenv').config();
const express = require("express");
const connectDB = require("./db/db");
const cors = require("cors");
const todoRoutes = require("./routes/todoRoute");
const swaggerSetup = require("./swagger");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/todos", todoRoutes);

swaggerSetup(app);

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
