const express = require('express')
const configDb = require('./dbConfig.js')
const dotEnv = require('dotenv')
const cors = require('cors')
const cookieParser = require('cookie-parser')
dotEnv.config()

const app = express()
app.use(express.json())
app.use(cors({
    origin:"http://localhost:5175",
    credentials:true
}))
app.use(cookieParser())
configDb.connectDb()

const userRoutes = require('./routes/user.route.js')
app.use('/api/auth' ,userRoutes)

const movieRoutes = require('./routes/movie.route.js')
app.use('/api/movie',movieRoutes)

const theatreRoutes = require('./routes/theatre.route.js')
app.use('/api/theatre',theatreRoutes)

const showRoutes = require('./routes/show.route.js')
app.use('/api/show',showRoutes)

const bookingRoutes = require('./routes/booking.route.js')
app.use('/api/booking',bookingRoutes)



app.listen(8003,()=>{
    console.log('Server Started')
})