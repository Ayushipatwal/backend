const userModel = require("../model/user.model.js");
const jwt = require("jsonwebtoken")
const bcrypt =require("bcryptjs")
async function register(req,res) {
    const {
        firstName, lastName,   email,  password,  role = "user" } = req.body;

    const ifuserexisted = await userModel.findOne({
        $or: [{
                firstName}, { lastName }, {email }
        ]
    })
    if (ifuserexisted) {
        return res.status(400).json({
            message: "User already exists"
        });
    }


      const hash =await bcrypt.hash(password, 10)
    const user = await userModel.create({
            firstName,
            lastName,
            email,
            password:hash,
            role
        }

    )

    const token = jwt.sign({
        id: user._id,
        role: user.role
    }, process.env.JWT_SECRET)

  

    res.cookie("token", token)

    res.status(201).json({
        message: "user resgister succesfully",
        user: {
            id: user._id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            role: user.role

        }
    })



}
module.exports={register}