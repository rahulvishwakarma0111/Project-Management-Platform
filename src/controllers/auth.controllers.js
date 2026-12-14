import { User } from '../models/user.models.js';
import { ApiResponse } from "../utils/api-response.js";
import { ApiError } from "../utils/api-error.js";
import asyncHandler from "../utils/async-handler.js";
import { sendEmail, emailVerificationMailgenContent } from "../utils/email.js";

const generateAccessAndRefreshTokens = async (userId) => {

    try {

        const user = await User.findById(userId);

        const accessToken = user.generateAccessToken();
        const refreshToken = user.generateRefreshToken();

        user.refreshToken = refreshToken;
        await user.save({ validateBeforeSave: false });

        return { accessToken, refreshToken };
    }
    catch (error) {
        throw new ApiError(500, "Failed to generate access and refresh tokens");
    }
}

const registerUser = asyncHandler(async (req, res, next) => {

    const { username, email, password } = req.body;

    const existingUser = await User.findOne({
        $or: [
            { email: email },
            { username: username }
        ]
    });

    if (existingUser) {
        return next(new ApiError(400, "User with this email or username already exists"));
    }

    const user = await User.create({
        username: username,
        email: email,
        password: password,
        isEmailVerified: false
    })

    const { unHashedToken, hashedToken, tokenExpiry } = user.generateTemporaryToken();

    user.emailVerificationToken = hashedToken;
    user.emailVerificationTokenExpiry = tokenExpiry;
    await user.save({ validateBeforeSave: false });

    // Our part is all done on server side, Now we need to send an email, So the same token can be sent to user itself for email verification, That's the final part

    const verificationUrl = `${req.protocol}://${req.get('host')}/api/v1/auth/verify-email?token=${unHashedToken}`;

    await sendEmail({
        email: user?.email,
        subject: "Please verify your email",
        mailgenContent: emailVerificationMailgenContent(
            user.username,
            verificationUrl
        )
    });

    // Now we have created and sent this user but we need to send response back to the client

    // Our user schema has sensitive fields like password, refreshToken, and email, which we don't want to send back to the client

    // We send only the non-sensitive fields back to the client


    const createdUser = await User.findById(user._id).select("-password -refreshToken -emailVerificationToken -emailVerificationTokenExpiry");

    if (!createdUser) {
        return next(new ApiError(500, "Failed to create user"));
    }

    res.status(201).json(new ApiResponse(201, "User registered successfully and verification email sent on your email", createdUser));

})


const loginUser = asyncHandler(async (req, res, next) => {

    const { email, password } = req.body;

    if (!email || !password) {
        throw new ApiError(400, "Email and password are required");
    }

    const user = await User.findOne({ email: email });

    if (!user) {
        throw new ApiError(404, "User not found");
    }

    const isPasswordValid = await user.isPasswordValid(password);

    if (!isPasswordValid) {
        throw new ApiError(401, "Invalid password");
    }

    const { accessToken, refreshToken } = await generateAccessAndRefreshTokens(user._id);

    const loggedInUser = await User.findById(user._id).select("-password -refreshToken -emailVerificationToken -emailVerificationTokenExpiry");

    const options = {
        httpOnly: true,
        secure: true,
    }

    return res.status(200)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", refreshToken, options)
        .json(new ApiResponse(200, "User logged in successfully", loggedInUser));
})


const logoutUser = asyncHandler(async (req, res, next) => {

    await User.findByIdAndUpdate(req.user._id,
        {
            $set: {
                refreshToken: null
            }
        },
        {
            new: true
        }
    );

    const options = {
        httpOnly: true,
        secure: true,
    }

    return res.status(200)
        .clearCookie("accessToken", options)
        .clearCookie("refreshToken", options)
        .json(new ApiResponse(200, "User logged out successfully"));

});

export { registerUser, loginUser, logoutUser };