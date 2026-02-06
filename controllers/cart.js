const Cart = require("../models/Cart");

const { errorHandler } = require('../auth');


module.exports.getCart = (req, res) => {
    return Cart.findOne({userId : req.user.id})
        .then(cart => {
            if (cart) {
                return res.status(200).send({cart});
            }
            return res.status(404).send({error : "No cart found"});
        })
        .catch(error => errorHandler(error, req, res));
};


module.exports.addToCart = (req, res) => {

    const userId = req.user.id;
    const { productId, quantity, subTotal } = req.body;

    const qty = Number(quantity) || 1;
    const itemSubTotal = Number(subTotal) || 0;

    return Cart.findOne({userId})
        .then(cart => {

            if (!cart) {
    
                const newCart = new Cart({
                    userId,
                    cartItems: [{ productId, quantity: qty, subTotal: itemSubTotal  }],
                    totalPrice: itemSubTotal
                });

                return newCart.save().then(result => res.status(201).send({
                        success: true,
                        message: "Item added to cart successfully",
                        cart: result
                    })).catch(error => errorHandler(error, req, res));

            } else {
           
                const existingItem = cart.cartItems.findIndex(
                    item => item.productId.toString() === productId.toString());

                if (existingItem > -1) {

                    cart.cartItems[existingItem].quantity += qty
                    cart.cartItems[existingItem].subTotal += itemSubTotal;

                } else {
                
                    cart.cartItems.push({
                        productId,
                        quantity: qty,
                        subTotal: itemSubTotal 
                    });
                }
               
                cart.totalPrice = cart.cartItems.reduce((acc, item) => acc + Number(item.subTotal),0);

                return cart.save().then(updatedCart => res.status(200).send({
                        success: true,
                        message: "Item updated to cart successfully",
                        cart: updatedCart
                    })).catch(error => errorHandler(error, req, res));
            }

        })
        .catch(error => errorHandler(error, req, res));
};


module.exports.updateCartQuantity = (req, res) => {

    const userId = req.user.id;
    const { productId, newQuantity } = req.body; 

    const newQty = Number(newQuantity) || 1;

    return Cart.findOne({ userId }).then(cart => {

            if (!cart) {
                return res.status(404).send({ message: "No cart found" });
            }

            const existingItemIndex = cart.cartItems.findIndex(
            item => item.productId.toString() === productId.toString());

            if (existingItemIndex === -1) {
                return res.status(404).send({ message: "Item not found in cart" });
            }

            const existingItem = cart.cartItems[existingItemIndex];

            const unitPrice = existingItem.subTotal / existingItem.quantity;

            existingItem.quantity = newQty;
            existingItem.subTotal = unitPrice * newQty;

            cart.totalPrice = cart.cartItems.reduce((acc, item) => acc + Number(item.subTotal),0);

            return cart.save().then(updatedCart => res.status(200).send({
                    message: "Cart updated successfully",
                    cart: updatedCart
                })).catch(error => errorHandler(error, req, res));
        })
        .catch(error => errorHandler(error, req, res));
};


module.exports.removeFromCart = (req, res) => {

    const userId = req.user.id;
    const productId = req.params.productId

    return Cart.findOne({userId}).then(cart => {

        if(!cart) {

            return res.status(404).send({error: "Cart not found"});
        }

        const existingItemIndex = cart.cartItems.findIndex(
        item => item.productId.toString() === productId.toString());

        if(existingItemIndex > -1) {

            cart.cartItems = cart.cartItems.filter(item => item.productId.toString() !== productId.toString());

            cart.totalPrice = cart.cartItems.reduce((sum, item) => sum + item.subTotal, 0);

            return cart.save().then(result => res.status(200).send({
                 message: "Item removed successfully",
                cart: result    
            })).catch(error => errorHandler(error, req, res));
        }else{

            return res.status(404).send({error: "Item not found in cart"})
        }

    }).catch(error => errorHandler(error, req, res))

}

module.exports.clearCart = (req, res) => {

    const userId = req.user.id;

    return Cart.findOne({userId}).then(cart => {

        if(!cart) {

            return res.status(404).send({message: "Cart not found"});
        }

        if(cart.cartItems.length > 0){

            cart.cartItems = [];
            cart.totalPrice = 0;

            return cart.save().then(result => res.status(200).send({
                message: "Cart cleared successfully",
                cart: result
            })).catch(error => errorHandler(error, req, res));
        }else{

            return res.status(200).send({ message: "Cart is already empty" });
        }

    }).catch(error => errorHandler(error, req, res));
}
