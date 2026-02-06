const Order = require("../models/Order");

const Product = require("../models/Product");
const Cart = require("../models/Cart");

const { errorHandler } = require("../auth");


module.exports.createOrder = (req, res) => {
  const userId = req.user.id;
  const { items } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).send({ message: "No items selected for checkout" });
  }

  return Cart.findOne({ userId }).then(cart => {
    if (!cart) return res.status(404).send({ message: "No cart found" });

    const productsOrdered = items.map(ci => ({
      productId: ci.productId,
      quantity: ci.quantity,
      subTotal: ci.subTotal
    }));

    const totalPrice = productsOrdered.reduce((sum, i) => sum + i.subTotal, 0);

    const newOrder = new Order({
      userId,
      productsOrdered,
      totalPrice
    });

    return newOrder.save().then(savedOrder => {

      cart.cartItems = cart.cartItems.filter(ci =>
        !items.some(i => i.productId === ci.productId)
      );

      cart.totalPrice = cart.cartItems.reduce((sum, i) => sum + i.subTotal, 0);

      return cart.save().then(() => {
        return res.status(201).send({ message: "item(s) ready for checkout" });
      }).catch(error => errorHandler(error, req, res));

    }).catch(error => errorHandler(error, req, res));

  }).catch(error => errorHandler(error, req, res));
}



module.exports.retrieveUserOrder = (req, res) =>{

  const userId = req.user.id;

  return Order.find({userId}).then(orders => {

    if(req.user.isAdmin) {

      res.status(401).send({message: "Non admin user only"})
    }

    if(orders.length === 0) {

      return res.status(404).send({message: "No order found"})
    
    }else {

      return res.status(200).send({orders})
    }

  }).catch(error => errorHandler(error, req, res));

}

module.exports.retrieveAllOrder = (req, res) =>{

  return Order.find({}).then(order => {

    if(order.length === 0) {

      return res.status(404).send({message: "No order found"})
    
    }else {

      return res.status(200).send({order})
    }

  }).catch(error => errorHandler(error, req, res));

}