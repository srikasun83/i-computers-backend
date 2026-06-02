import User from "../models/user.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export async function createUser(req, res) {

try {
    const password=req.body.password;
    const passwordhash = bcrypt.hashSync(password, 10);

    const user = new User({
        email: req.body.email,
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        password: passwordhash
    });

    await user.save();
    res.json({ message: "User created successfully" });

    } catch (error) {
        console.error("Error creating user:", error);
        return res.status(500).json({ message: "Internal Server error" });
    }
}


export async function loginUser(req, res) {

    try {

        const email = req.body.email;
        const password = req.body.password;

        const user = await User.findOne({ email: email });
        
        if (user === null) {
            return res.status(404).json({ message: "User does not exist" });
        }

        const ispasswordmatch = bcrypt.compareSync(password, user.password);

        if(ispasswordmatch){

            

            const userInfo={

                email: user.email,
                firstName: user.firstName,
                lastName: user.lastName,
                image: user.image,
                emailverified: user.isemailVerified,
                isAdmin: user.isAdmin,
                isBlocked: user.isBlocked

            }

            const token =jwt.sign(userInfo,process.env.jwtSecretkey)
            res.json({ token: token });

        } else {

            res.status(401).json({ message: "Invalid password" });     

        }

    } catch (error) {
        console.error("Error logging in user:", error);
        return res.status(500).json({ message: "Internal Server error" });
    }
}

export function isAdmin(req){

    if(req.user==null){
        return false;
    }
    if(!req.user.isAdmin){
        return false;
    }
    return true;
}
