const userModel = require('../models/user.model.js')
const jwt = require('jsonwebtoken')
const emailService = require('../services/email.service.js')
const tokenBlackListModel = require('../models/tokenBlackList.model.js')
// Uer Registration API

const userRegisterController = async (req,res) => {
    const {email, password, name} = req.body

    const isExist = await userModel.findOne({
        email:email
    })

    if(isExist){
        return res.status(422).json({
            message:"User already exist",
            status:"failed" 
        })
    }

    const user = await userModel.create({
        email,password,name
    })

    const token = jwt.sign({userId: user._id},process.env.JWT_SECRET, { expiresIn: "3d" })

    res.cookie("token",token)
    res.status(201).json({
        message:"User registered successfully",
        user: {
            _id:user._id,
            email: user.email,
            name: user.name
        },
    })

await emailService.sendRegistrationEmail(user.email,user.name)
 console.log(`Registration email sent to ${user.email}`);
 console.log(`Email content: Welcome ${user.name}, thank you for registering with Backend Ledger!`);
}



const userLoginController = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await userModel.findOne({ email }).select("+password");

        // Check if user exists
        if (!user) {
            return res.status(401).json({
                message: "Email or Password Invalid"
            });
        }

        // Check password
        const isPasswordValid = await user.comparePassword(password);

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Email or Password Invalid"
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET
        );

        // Set cookie
        res.cookie("token", token)
        res.cookie("token", token)
         res.status(200).json({
            message: "User Login successfully",
            user: {
                _id: user._id,
                email: user.email,
                name: user.name
            },
            token: token
        });


        
    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};


const userLogoutController = async (req, res) => {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[1];

    if (!token) {
        return res.status(400).json({
            message: "Token is required for logout"
        });
    }


    await tokenBlackListModel.create({
        token: token
    })

      res.clearCookie("token", "")


     res.status(200).json({
        message: "User logged out successfully"
    })

}


module.exports = {userRegisterController,userLoginController,userLogoutController}