const express = require('express');
const authRoute = require('./routes/auth.route');
const musicRoute = require('./routes/music.route')
const cookieParser = require('cookie-parser');
const app = express();
app.use(cookieParser());
const cors = require('cors');
app.use(express.json());
app.use(cors({
    origin:'http://localhost:5173',
    credentials:true
}));


app.use('/api/auth',authRoute)
app.use('/api/music',musicRoute)

module.exports = app;