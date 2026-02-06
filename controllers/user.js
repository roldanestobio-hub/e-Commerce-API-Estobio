const User = require('../models/User');
const bcrypt = require('bcryptjs');
const auth = require("../auth");

const { errorHandler } = require('../auth');

module.exports.registerUser = (req, res) => {

    if (!req.body.email.includes("@")){
        return res.status(400).send({error: "Email invalid"}); 
    } // Add proper error message instead of bolean(true/false)

    else if (req.body.mobileNo.length !== 11){
        return res.status(400).send({error: "Mobile number invalid"});
    }
    else if (req.body.password.length < 8) {
        return res.status(400).send({error: "Password must be atleast 8 characters"});
    } else {

        let newUser = new User({
            firstName : req.body.firstName,
            lastName : req.body.lastName,
            email : req.body.email,
            mobileNo : req.body.mobileNo,
            password : bcrypt.hashSync(req.body.password, 10)
        })

        return newUser.save()
        .then((result) => res.status(201).send({message: "Registered Successfully"}))
        .catch(error => errorHandler(error, req, res));
        
    }
};

module.exports.loginUser = (req, res) => {

    if (req.body.email.includes("@")) {

        return User.findOne({ email : req.body.email })
        .then(result => {

            if(result == null){

                return res.status(404).send({error: "No email found"});

            } else {

                const isPasswordCorrect = bcrypt.compareSync(req.body.password, result.password);

                if (isPasswordCorrect) {

                    return res.status(200).send({ message : "Login Success!",access : auth.createAccessToken(result)});

                } else {

                    return res.status(401).send({error:"Email and password do not match"});

                }
            }
        })
        .catch(error => errorHandler(error, req, res));

    } else {

        return res.status(400).send({error: "Invalid Email"});
    }
}


module.exports.getProfile = (req,res) => {

    return User.findById(req.user.id)
    .then(user => {
        if(!user){
            return res.status(404).json({error: "User not found"})
        }
        user.password = "";
        return res.status(200).send(user);
    })
    .catch(error => errorHandler(error, req, res));

};

module.exports.getAllProfile = (req, res) => {

    return User.find({}).then(user => {
        if(!user){
            return res.status(404).send({message: "Cannot load the users info"})
        }
        user.password = "";
        return res.status(200).send(user)
    }).catch(error => errorHandler(error, req, res))
}

module.exports.updateUserAsAdmin = async (req, res) => {
  try {
    

    const updatedUser = await User.findByIdAndUpdate(
        req.params.id,
      { $set: { isAdmin: true } },
      { new: true }
      
    );

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({updatedUser:updatedUser});
  } catch (error) {
    console.error('Admin update error:', error);
    return res.status(500).send({
        error: 'Failed to find',
        deatils: error
    });
  }
};

module.exports.updateUserAsUser = async (req, res) => {
  try {
    

    const updatedUser = await User.findByIdAndUpdate(
        req.params.id,
      { $set: { isAdmin: false } },
      { new: true }
      
    );

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({updatedUser:updatedUser});
  } catch (error) {
    console.error('User update error:', error);
    return res.status(500).send({
        error: 'Failed to find',
        deatils: error
    });
  }
};


module.exports.resetPassword = async (req, res) => {
    try {
        
        const { newPassword } = req.body;
        if (!newPassword) {
            return res.status(400).json({ message: "New password is required" });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            { password: hashedPassword },
            { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json({ message: "Password reset successfully" });

    } catch (error) {
        console.error("Reset Password Error:", error);
        return res.status(500).json({ message: "Server error" });
    }
};