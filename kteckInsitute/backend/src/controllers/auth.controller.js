
import userModel from "../modules/auth.module.js";
import bcrypt from "bcryptjs";

import {
    generateAccessToken,
    generateRefreshToken,
    readRefreshToken
} from "../utils/auth.utilis.js";


// ================= REGISTER =================

export const authRegisterController = async (req, res) => {
    try {

        const { name, email, password, number } = req.body;

        const alreadyExistEmail = await userModel.findOne({ email });

        if (alreadyExistEmail) {
            return res.status(400).json({
                success: false,
                message: "Email already exists"
            });
        }

        const hashPassword = await bcrypt.hash(password, 6);

        const user = await userModel.create({
            name,
            email,
            password: hashPassword,
            number
        });

        const accessToken = generateAccessToken({
            userId: user._id
        });

        const refreshToken = generateRefreshToken({
            userId: user._id
        });

        await userModel.findByIdAndUpdate(user._id, {
            refreshToken
        });

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax"
        });

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: {
                user: {
                    name: user.name,
                    email: user.email,
                    number: user.number
                },
                accessToken
            }
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


// ================= LOGIN =================

export const authLoginController = async (req, res) => {
    try {

        const { email, password } = req.body;

        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User not found"
            });
        }

        const isPasswordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid password"
            });
        }

        const accessToken = generateAccessToken({
            userId: user._id
        });

        const refreshToken = generateRefreshToken({
            userId: user._id
        });

        await userModel.findByIdAndUpdate(user._id, {
            refreshToken
        });

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax"
        });

        return res.status(200).json({
            success: true,
            message: "Login successful",
            data: {
                user: {
                    name: user.name,
                    email: user.email,
                    number: user.number
                },
                accessToken
            }
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


// ================= REFRESH TOKEN =================

export const authRefreshController = async (req, res) => {
    try {

        const refreshToken = req.cookies.refreshToken;

        if (!refreshToken) {
            return res.status(401).json({
                success: false,
                message: "Refresh token not found"
            });
        }

        const decoded = readRefreshToken(refreshToken);

        const { userId } = decoded;

        const user = await userModel.findById(userId);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        if (refreshToken !== user.refreshToken) {
            return res.status(401).json({
                success: false,
                message: "Refresh token mismatch"
            });
        }

        const accessToken = generateAccessToken({
            userId: user._id
        });

        const newRefreshToken = generateRefreshToken({
            userId: user._id
        });

        await userModel.findByIdAndUpdate(user._id, {
            refreshToken: newRefreshToken
        });

        res.cookie("refreshToken", newRefreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax"
        });

        return res.status(200).json({
            success: true,
            message: "Token rotated successfully",
            data: {
                accessToken,
                user: {
                    name: user.name,
                    email: user.email,
                    userId: user._id
                }
            }
        });

    } catch (error) {

        console.log(error);

        return res.status(401).json({
            success: false,
            message: "Invalid or expired refresh token"
        });
    }
};


// ================= LOGOUT =================

export const authLogoutController = async (req, res) => {
    try {

        const refreshToken = req.cookies.refreshToken;

        if (refreshToken) {

            await userModel.findOneAndUpdate(
                { refreshToken },
                { $set: { refreshToken: null } }
            );

        }

        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax"
        });

        return res.status(200).json({
            success: true,
            message: "Logout successful"
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


// ================= AUTH ME =================

export const authMeController = async (req, res) => {
    try {

        const { userId } = req.user;

        const user = await userModel.findById(userId)
            .select("-password -refreshToken");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "User fetched successfully",
            data: {
                user: {
                    name: user.name,
                    email: user.email,
                    number: user.number,
                    id: user._id
                }
            }
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};
