const jwt = require("jsonwebtoken");


const musicAuth = (req, res, next) => {

     const token = req.cookies.token;
    if(!token){
        return res.status(401).json({message:"Unauthorized"})
    }
    let verifyingToken;
    try{
        verifyingToken = jwt.verify(token, process.env.JWT_SECRET);
        if(!verifyingToken){
            return res.status(401).json({message:"Unauthorized"})
        }
    } catch (error) {
        return res.status(500).json({message:"Internal Server Error", error: error.message})
    }
    req.user = verifyingToken;
    next();
}

module.exports = musicAuth