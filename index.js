//Making file ready for production by adding .env file
//deatailed explanation in next SS

require('dotenv').config()      
const express = require("express");
const app = express();
const port = process.env.PORT;      //This reads value from .env.

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/login", (req, res) => {
  res.send("<h1>Please login</h1>");
});

app.get("/youtube", (req, res) => {
  res.send("<h2>MANPUR</h2>");
});

app.get("/twitter", (req, res) => {
  res.send("twitter.com/myusername");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
//on running npm run start this file will run & our server will start

