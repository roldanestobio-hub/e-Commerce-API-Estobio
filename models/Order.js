const mongoose = require('mongoose');

//[SECTION] Schema/Blueprint
const orderSchema = new mongoose.Schema({
	userId:{type: String, required: [true, 'User ID Required']},
	productsOrdered: [{

		productId: {type: String, required: [true, 'Product Id Required']},
		quantity: {type: Number, required: [true, 'Quantity Required']},
		subTotal: {type: Number, required: [true, "subTotal Required"]}
	}],
	totalPrice: {type: Number, required: [true, "totalPrice Required"]},
	orderedOn: {type: Date, default: Date.now},
	status: {type: String, default: 'Pending'}
});

// [Section] Module Export
module.exports = mongoose.model('Order', orderSchema);