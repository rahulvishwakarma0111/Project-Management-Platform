import { User } from "../models/user.models.js";
import { ApiError } from "../utils/api-error.js";
import asyncHandler from "../utils/async-handler.js";
import jwt from "jsonwebtoken";


export const verifyJWT = asyncHandler(async (req, res, next) => {


    const token = req.cookies?.accessToken || req.header("Authorization")?.split(' ')[1];

    if (!token) {
        throw new ApiError(401, 'Unauthorized: No token provided');
    }

    // Here you would typically verify the token and extract the user information
    // For example, using jwt.verify(token, secret)

    try {

        const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);

        const user = await User.findById(decodedToken._id).select('-password -refreshToken -emailVerificationToken -emailVerificationTokenExpiry');

        if (!user) {
            throw new ApiError(401, 'Unauthorized: User not found');
        }

        req.user = user;
        next();
        
    } catch (error) {
        throw new ApiError(401, 'Unauthorized: Invalid token');
    }
});