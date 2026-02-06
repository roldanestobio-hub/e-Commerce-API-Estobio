const Product = require("../models/Product");
const { errorHandler } = require('../auth');

module.exports.addProduct = (req, res) => {

    let newProduct = new Product({
        name : req.body.name,
        description : req.body.description,
        price : req.body.price 
    })

    Product.findOne({ name: req.body.name })
    .then(existingProduct => { 
        if (existingProduct) {

            return res.status(409).send({error : 'Unit already exists'});

        } else {

            return newProduct.save()
            .then(result => res.status(201).send({message: "Unit Created Successfully",result})).catch(error => errorHandler(error, req, res))
        }
    })
    .catch(error => errorHandler(error, req, res));
}

module.exports.getAllProduct = (req, res) => {

    return Product.find({   })
    .then(result => {

        if(result.length > 0) {

            return res.status(200).send(result);

        } else {

            return res.status(404).send({message : "No Unit found"});
        }
    })
    .catch(error => errorHandler(error, req, res));
};

module.exports.getAllFeatured = (req, res) => {


    return Product.find({isFeatured:true, isActive:true})
    .then(result => {

        if(result.length > 0) {

            return res.status(200).send(result);

        } else {

            return res.status(404).send({message : "No Featured Units found"});
        }
    })
    .catch(error => errorHandler(error, req, res));
};

module.exports.getFeatured = (req, res) => {

    let updateFeatured = {
        isFeatured: true
    }

    return Product.findByIdAndUpdate(req.params.productId, updateFeatured)
    .then(product => {
        if (product) {

            if (!product.isFeatured) {
                return res.status(200).send({message: "Unit already Featured", updateFeatured: product});
            }

            res.status(200).send({success: true, message: "Unit Featured successfully"});

        } else {

            res.status(400).send({error: "Unit not found"});

        }
    })
    .catch(error => errorHandler(error, req, res));

};

module.exports.getUnFeatured = (req, res) => {

    let updateFeatured = {
        isFeatured: false
    }

    return Product.findByIdAndUpdate(req.params.productId, updateFeatured)
    .then(product => {
        if (product) {

            if (!product.isFeatured) {
                return res.status(200).send({message: "Unit already Not Featured", updateFeatured: product});
            }

            res.status(200).send({success: true, message: "Unit UnFeatured successfully"});

        } else {

            res.status(400).send({error: "Unit not found"});

        }
    })
    .catch(error => errorHandler(error, req, res));

};

module.exports.getAllActive = (req, res) => {

    Product.find({ isActive: true })
    .then(result => {

        if (result.length > 0) {

            return res.status(200).send(result);

        } else {

            return res.status(404).send({message: "No Active Unit Yet"})
        }
    })
    .catch(error => errorHandler(error, req, res));
};

module.exports.getProduct = (req, res) => {

    Product.findById(req.params.productId)
    .then(product => {
        if(product) {

            return res.status(200).send(product);

        } else {

            return res.status(404).send(false);
        }
    })
    .catch(err => errorHandler(err, req, res));
};

module.exports.updateProduct = (req, res)=>{

    let updatedProduct = {
        name: req.body.name,
        description: req.body.description,
        price: req.body.price
    }

    return Product.findByIdAndUpdate(req.params.productId, updatedProduct)
    .then(product => {
        if (product) {

            res.status(200).send({success: true, message: "Product update successfully"});

        } else {

            res.status(404).send({error: "Product not found"});

        }
    })
    .catch(error => errorHandler(error, req, res));
};


module.exports.archivedProduct = (req, res) => {

    let updateActiveField = {
        isActive: false
    }

    return Product.findByIdAndUpdate(req.params.productId, updateActiveField)
    .then(product => {
        if (product) {

            if (!product.isActive) {
                return res.status(200).send({message: "Product already archived", archivedProduct: product});
            }

            res.status(200).send({success: true, message: "Product archived successfully"});

        } else {

            res.status(400).send({error: "Product not found"});

        }
    })
    .catch(error => errorHandler(error, req, res));
};


module.exports.activateProduct = (req, res) => {

    let updateActiveField = {
        isActive: true
    }
    
    return Product.findByIdAndUpdate(req.params.productId, updateActiveField)
    .then(product => {
        if (product) {

            if (product.isActive) {
                return res.status(200).send({message: "Product already activated", activateProduct: product});
            }

            res.status(200).send({success: true, message: "Product activated successfully"});

        } else {

            res.status(404).send({error: "Product not found"});

        }
    })
    .catch(error => errorHandler(error, req, res));
};

module.exports.getProductByName = (req, res) => {
  const productName = req.body.name; 

  Product.find({ name: productName })
    .then(product => {
      if (product.length > 0) {
        return res.status(200).send(product);
      } else {
        return res.status(404).send({ message: "Product not found" });
      }
    })
    .catch(error => errorHandler(error, req, res));
};

module.exports.searchByPrice = async (req, res) => {
    try {
        const { minPrice, maxPrice } = req.body;

        // Validate numbers
        if (minPrice == null || maxPrice == null) {
            return res.status(400).send({
                message: "minPrice and maxPrice are required"
            });
        }

        if (minPrice > maxPrice) {
            return res.status(400).send({
                message: "minPrice cannot be greater than maxPrice"
            });
        }

        const products = await Product.find({
            price: {
                $gte: minPrice,
                $lte: maxPrice
            }
        });

        return res.status(200).send(products);

    } catch (error) {
        console.error("Price Search Error:", error);
        return res.status(500).send({ message: "Server error" });
    }

};
