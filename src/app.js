
const express = require('express')
const cors = require('cors')
const RequestLogger = require('./middleware/logger')
const errohandler = require('./middleware/errorHandler.js')

const ArticleRoutes = require('./routes/articleRoute.js')
const UserRoutes = require('./routes/userRoute.js')

const app = express()



app.use(express.json())

app.use(cors('*'))

app.use(RequestLogger)

app.use('/api/users', UserRoutes)
app.use('/api', ArticleRoutes)


app.use(errohandler)


module.exports = app