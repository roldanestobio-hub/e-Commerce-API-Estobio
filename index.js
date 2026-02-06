// [SECTION] Dependencies and Modules
const mongoose = require("mongoose");
const express = require("express");

const cors = require("cors");

// Require Modules:
const userRoute = require('./routes/user.js')
const productRoute = require('./routes/product.js')
const orderRoute = require('./routes/order.js')
const cartRoute = require('./routes/cart.js')

require('dotenv').config();

const app = express()

app.use(express.json());

const corsOptions = {

    origin: ['https://e-commerce-client-estobio.vercel.app/'], 
    credentials: true, 
    optionsSuccessStatus: 200 
};

app.use(cors(corsOptions));

mongoose.connect(process.env.MONGODB_STRING);

mongoose.connection.once('open', () => console.log('Now connected to MongoDB Atlas.'));

// Route as middleware:

app.use("/users", userRoute);
app.use("/products", productRoute);
app.use("/cart", cartRoute);
app.use("/orders", orderRoute);


// Start server
if (require.main === module) {

    app.listen(process.env.PORT || 3000, () =>

        console.log(`API is online on port ${process.env.PORT || 3000}`)

    );

}


// Export for testing

module.exports = { app, mongoose };