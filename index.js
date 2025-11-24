require('dotenv').config()

const express = require('express')
// import express from "express";
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get("/twitter", (req, res) => {
  res.send("This is Twitter")
})
 
app.get("/facebook", (req, res) => {
  res.send("<h1>This is Facebook</h1>")
})
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})