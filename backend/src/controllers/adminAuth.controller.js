import { asyncHandler } from "../utils/asyncHandler.util.js";
import Admin from "../models/Admin.model.js"
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerAdmin = asyncHandler(async (req, res) => {
    const { userName, email, password, confirmPassword } = req.body;

    if (!email || !password || !confirmPassword) {
        return res.status(400).json({ message: "All fields are required!" });
    }

    const user = await Admin.findOne({ email });
    if (user) {
        return res.status(409).json({ message: "Email is already used!" });
    }

    if (password !== confirmPassword) {
        return res.status(400).json({ message: "Password is not same!" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const data = {
        userName,
        email,
        status: true,
        password: hashedPassword,
        confirmPassword: hashedPassword
    };

    await Admin.create(data);
    res.status(201).json({ message: "Admin registered successfully!", data });
});

export const loginAdmin = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "All fields are required!" });
    }

    const user = await Admin.findOne({ email });
    if (!user) {
        return res.status(404).json({ message: "Email not found, register first!" });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
        return res.status(400).json({ message: "Password is not correct" });
    }

    const accessToken = jwt.sign(
        { _id: user._id },
        process.env.ACCESS_TOKEN,
        { expiresIn: process.env.ACCESS_TOKEN_EXPIRESIN }
    );

    const refreshToken = jwt.sign(
        { _id: user._id },
        process.env.REFRESH_TOKEN,
        { expiresIn: process.env.REFRESH_TOKEN_EXPIRESIN }
    );

    user.refreshToken = refreshToken;
    await user.save();

    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge: 24 * 60 * 60 * 1000
    });
    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge: 24 * 60 * 60 * 1000
    });

    res.status(200).json({ message: "Admin logged in successfully!", user });
});

export const logout = asyncHandler(async (req, res) => {
    const user = req.user;
    if (!user) {
        return res.status(401).json({ message: "Unauthorized User!" });
    }

    await Admin.findByIdAndUpdate(user._id, { $set: { refreshToken: null } }, { new: true });
    res.clearCookie("accessToken", {
        httpOnly: true,
        secure: true,
    });
    res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: true,
    });

    res.status(200).json({ message: "Admin logout successfully" });
});