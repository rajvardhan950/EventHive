const express=require('express');
const dotenv = require('dotenv');
const cors=require('cors');
const mongoose=require('mongoose');
const authRoutes=require('./routes/auth.js');
const eventRoutes=require('./routes/event.js');
const bookingRoutes=require('./routes/booking.js');

dotenv.config();


const app=express();
app.use(cors());
app.use(express.json());

//Routes
app.use('/api/auth', authRoutes);
app.use('/api/event', eventRoutes);
app.use('/api/booking', bookingRoutes);

mongoose.connect(process.env.MONGODB_URI)
.then( ()=> {
    console.log('Connected to MongoDB');
})    
.catch((error) => {
    console.log('Error Connecting to MongoDB:', error); 
});

const PORT=process.env.PORT || 5001;
app.listen(PORT ,() => {
    console.log(` Server are running on port ${PORT}`);
})