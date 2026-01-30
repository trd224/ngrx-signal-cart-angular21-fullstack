const express = require("express");
const http = require('http');
const connectTOMongoDB = require("./connection/dbConnection");
const { initSocket } = require("./socket");
const cors = require("cors");
const app = express();
const server = http.createServer(app);

const PORT = 4000;

connectTOMongoDB("mongodb://127.0.0.1:27017/ngrxCartDatabase")
  .then(() => console.log("connected to mongodb"))
  .catch((err) => console.log(err));

app.use(cors({
  origin: 'http://localhost:4200', // Allow requests from this origin
  //methods: ['GET', 'POST'], // Specify the allowed methods
  credentials: true // Allow credentials (if needed)
}));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

initSocket(server);

app.use("/user", require("./routers/user"));
app.use("/chat", require("./routers/chat"));
app.use("/product", require("./routers/product"));

server.listen(PORT, () => console.log(`server running on port ${PORT}`));
