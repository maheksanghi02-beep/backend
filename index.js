require('dotenv').config()
const express = require('express')

const app = express()

const port = 4000;

app.get('/login', (req, res) => {
  res.send('LOGIN WORKING')
})

app.get('/', (req, res) => {
  res.send('HOME')
})
app.get('/youtube' , (req,res) => {
    res.send("<h2>kya hai</h2>")
})

app.listen(process.env.PORT , () => {
  console.log(`Server running on port ${port}`)
})
