import "dotenv/config";
import jwt from "jsonwebtoken";
import Admin from "../models/Admin.model.js";

export const verifyJWT = async (req, res, next) => {
    try {
        const token = req.cookies.accessToken;
        if (!token) {
            return res.status(404).json({ message: "Token not provided!" });
        }

        const decodedToken = jwt.verify(token, process.env.ACESS_TOKEN);
        if (!decodedToken) {
            return res.status(401).json({ message: "Unauthorized User!" });
        }

        const user = await Admin.findOne({ _id: decodedToken._id });
        if (!user) {
            return res.status(404).json({ message: "User not found!" });
        }

        req.user =user;
        next()
    } catch (error) {
        throw new Error("Unauthorized User!");
    }
};