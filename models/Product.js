const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {type: String, required: [true, 'Name Required']},
    description: {type: String, required: [true, 'Description Required']},
    price: { type: Number, required: [true, 'Price Required']},
    isFeatured: {type: Boolean, default: false},
    isActive: {type: Boolean, default: true},
    createdOn: {type: Date,default: Date.now},
    image: {type: String, default: "default.jpg"}
});

module.exports = mongoose.model('Product', productSchema);