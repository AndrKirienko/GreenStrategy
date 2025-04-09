const express = require('express')
const createDBConnection = require('./db')

const app = express()

app.use(express.json())

const init = async () => {
  try {
    const db = await createDBConnection()
  } catch (err) {
    console.error('Error:', err.message)
  }
}

init()

module.exports = app
