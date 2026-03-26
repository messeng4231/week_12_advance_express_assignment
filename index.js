require('dotenv').config()

const config = require('../Advance_Express/src/config/checkEnv')

const connectDB = require('./src/config/connectDB')
const app = require('./src/app')

const PORT = process.env.PORT


app.listen(config.PORT, async () => {
    await connectDB()
    console.log(`Server listening on ${config.PORT}`)
})