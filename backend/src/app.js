const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const itemsRoutes = require("./routes/itemsRoutes");
const ordersRoutes = require("./routes/ordersRoutes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(helmet());
app.use(cors());
app.use(morgan("dev"));
app.use(express.json());

app.use("/items", itemsRoutes);
app.use("/orders", ordersRoutes);

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use(errorHandler);

module.exports = app;
