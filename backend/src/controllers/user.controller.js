const userModel = require("../model/user.model")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")



const userRegister = async (req, res) => {
    try {
        const { userName, email, password, bio, profileImage } = req.body

        const userAlreadyexist = await userModel.findOne({
            $or: [
                { userName: userName },
                { email: email }
            ]
        })

        if (userAlreadyexist) return res.status(400).json({
            success: false,
            message: "User already exist"
        });

        const hashPassword = await bcrypt.hash(password, 10);
        const user = await userModel.create({
            userName,
            email,
            password: hashPassword,
            bio,
            profileImage
        })

        const jwt_token = jwt.sign({ id: user._id }, process.env.JWT_SECRET , { expiresIn: '1d' })
        res.cookie("token", jwt_token, { httpOnly: true })

        res.status(201).json({
            message: "User registered successfully",
            user,
            jwt_token
        })
    } catch (err) {
        console.error(err)
        res.status(500).json({ success: false, message: 'Server error' })
    }

}

const userLogin = async (req, res) => {
    try {
        const { userName, email, password } = req.body

        if (!password || (!email && !userName)) return res.status(400).json({ success: false, message: 'Provide email or username and password' })

        const user = await userModel.findOne({
            $or: [
                { userName: userName },
                { email: email }
            ]
        })

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not registered"
            })
        }

        const isPasswordMatch = await bcrypt.compare(password, user.password)

        if (!isPasswordMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid credentials"
            })
        }
        const jwt_token = jwt.sign({ id: user._id }, process.env.JWT_SECRET , { expiresIn: '1d' } )
        res.cookie("token", jwt_token, { httpOnly: true })

        res.status(200).json({
            message: "User logged in successfully",
            user: user,
            jwt_token
        })
    } catch (err) {
        console.error(err)
        res.status(500).json({ success: false, message: 'Server error' })
    }

}


module.exports = {
    userRegister,
    userLogin
}








