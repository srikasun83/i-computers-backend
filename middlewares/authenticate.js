import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();    

export default function authenticateUser(req, res, next){
        const header = req.header("Authorization");

        if (!header || !header.startsWith("Bearer ")) {
            return next();
        }

        const token = header.replace("Bearer ", "");

        jwt.verify(token, process.env.jwtSecretkey, 
            (err, decoded) => {
                if (err || !decoded) {
                    return res.status(401).json({ message: "Unauthorized" });
                }

                req.user = decoded;
                next();
            }
        );
    }