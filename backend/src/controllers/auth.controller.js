const userModel = require("../models/register.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");


async function registerUser(req, res) {
    const { username, email, password, role = "user" } = req.body;
    const isUserAlreadyExists = await userModel.findOne({
        $or: [
            { username },
            { email }
        ]})
    if (isUserAlreadyExists) {
        return res.status(409).json({ message: "User already exists" })
    }
    const hash = await bcrypt.hash(password, 10)
    const user = await userModel.create({
        username,
        email,
        password: hash,
        role
    })
    const token = jwt.sign({
        id: user._id,
        role: user.role,
    }, process.env.JWT_SECRET)
  res.cookie("token", token, {
            httpOnly: true,     // Prevents frontend JS from stealing the token (XSS protection)
            secure: false,      // Set to TRUE only if using HTTPS (leave false for localhost)
            sameSite: "lax",    // Vital for local development/cross-port requests
            maxAge: 24 * 60 * 60 * 1000 // Cookie expires in 1 day (matches JWT)
        });
    res.status(201).json({
        message: "User registered successfully",
        token,
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
        }
    })

}

async function loginUser(req, res) {

    const { username, email, password } = req.body;
    const user = await userModel.findOne({
        $or: [
            { username },
            { email }
        ]
    })
    if (!user) {
        return res.status(401).json({ message: "Invalid credentials" })
    }
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
        return res.status(401).json({ message: "Invalid credentials" })
    }
    const token = jwt.sign({
        id: user._id,
        role: user.role,
    }, process.env.JWT_SECRET)
    
  res.cookie("token", token, {
            httpOnly: true,     // Prevents frontend JS from stealing the token (XSS protection)
            secure: false,      // Set to TRUE only if using HTTPS (leave false for localhost)
            sameSite: "lax",    // Vital for local development/cross-port requests
            maxAge: 24 * 60 * 60 * 1000 // Cookie expires in 1 day (matches JWT)
        });

    res.status(200).json({
        message: "User logged in successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
        }
    })
}

async function logoutUser(req, res) {
    res.clearCookie("token")
    res.status(200).json({ message: "User logged out successfully" })
}

module.exports = { registerUser, loginUser, logoutUser };