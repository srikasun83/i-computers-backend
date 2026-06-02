import jwt from "jsonwebtoken";

export default function authenticateUser(req, res, next){
        const header = req.header("Authorization");

        if (!header || !header.startsWith("Bearer ")) {
            return next();
        }

        const token = header.replace("Bearer ", "");

        jwt.verify(token, "Sri@83321", 
            (err, decoded) => {
                if (err || !decoded) {
                    return res.status(401).json({ message: "Unauthorized" });
                }

                req.user = decoded;
                next();
            }
        );
    }