require('dotenv').config()
//console.log(process.env)

//console.log("Chai aur code")

const express = require('express')
//import express from "express"
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/login', (req, res) => {
    res.send('Ankit Kumar')
})

app.get('/sign', (req, res) => {
    res.send('<h1>Ankit kumar singha</h1>')
})


app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})