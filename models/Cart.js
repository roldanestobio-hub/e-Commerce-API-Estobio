const mongoose = require('mongoose');

// [Section] Schema/Blueprint
const cartSchema = new mongoose.Schema({
	userId: {
		type: String,
		required: [true, "User ID Required"]
	},

	cartItems: [{
		productId: {type: String, required: [true, 'Product Id Required']},
		quantity: {type: Number, required: [true, 'Quantity Required']},
		subTotal: {type: Number, required: [true, "subTotal Required"]}
	}],
	totalPrice: {type: Number, required: [true, "totalPrice Required"]},
	orderedOn: {type: Date, default: Date.now}

});

// [Section] Module Export
module.exports = mongoose.model('Cart', cartSchema);

