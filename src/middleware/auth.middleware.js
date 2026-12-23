const userModel = require('../models/user.model')
const tokenBlackListModel = require('../models/tokenBlackList.model')

const jwt = require('jsonwebtoken')

async function authMiddleware(req, res, next){

    const token = req.cookies.token || req.headers.authorization?.split(" ")[1]
    
    if(!token){
        return res.status(401).json({
            message: "Unauthoraize access"
        })
    }

    const isTokenBlackListed = await tokenBlackListModel.findOne({
        token: token
    })

    if(isTokenBlackListed){
        return res.status(401).json({
            message: "Token is Invalid, Please login again"
        })
    }

    try{

        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        const user = await userModel.findById(decoded.userId)
        req.user = user
        return next()

    }catch(err){

        return res.status(402).json({
            message: "Unauthoraize access"
        })
    }

}


async function authSystemUserMiddleware(req, res, next){

    const token = req.cookies.token || req.headers.authorization?.split(" ")[1]
    
    if(!token){
        return res.status(401).json({
            message: "Unauthoraize access"
        })
    }

    
    const isTokenBlackListed = await tokenBlackListModel.findOne({
        token: token
    })

    if(isTokenBlackListed){
        return res.status(401).json({
            message: "Token is Invalid, Please login again"
        })

    }
    
    try{

        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        const user = await userModel.findById(decoded.userId).select("+systemUser")
        if(!user.systemUser){
            return res.status(403).json({
                message: "Forbidden user"
            })
        }

        req.user = user
        return next()

    }catch(err){

        return res.status(402).json({
            message: "Unauthoraize access"
        })
    }
}

module.exports = {authMiddleware,authSystemUserMiddleware}
