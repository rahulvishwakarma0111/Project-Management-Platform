import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";

const userSchema = new Schema({

    avatar: {
        type: {
            url: String,
            localPath: String
        },
        default: {
            url: "https://placehold.co/200x200",
            localPath: ""
        }
    },
    username: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        index: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        index: true
    },
    fullName: {
        type: String,
        required: true,
        trim: true
    },
    password: {
        type: String,
        required: [true, "Password is required"],
    },
    isEmailVerified: {
        type: Boolean,
        default: false
    },
    refreshToken: {
        type: String
    },
    forgotPasswordToken: {
        type: String
    },
    forgotPasswordTokenExpiry: {
        type: Date
    },
    emailVerificationToken: {
        type: String
    },
    emailVerificationTokenExpiry: {
        type: Date
    }

}, { timestamps: true });

userSchema.pre("save", async function (next) {

    if (!this.isModified("password")) {
        return next();
    }

    this.password = await bcrypt.hash(this.password, 10)
    next();

    // This pre-save hook ensures that the password is hashed before saving the user document.

    // It checks if the password field has been modified, and if so, it hashes the new password before saving.

    // If the password has not been modified, the hook simply calls next() to continue with the save operation.

    // Else the password has been modified, and it will be hashed before saving.

    // The next() function is called to proceed with the save operation after the pre-save hook has completed.

    // This ensures that the password is never stored in plain text in the database.
});

userSchema.methods.isPasswordValid = async function (password) {
    return await bcrypt.compare(password, this.password);

    // This method allows us to verify if the provided password matches the hashed password stored in the database.
};

userSchema.methods.generateAccessToken = function () {

    return jwt.sign(
        {
            _id: this._id,
            email: this.email,
            username: this.username
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
    );
};

userSchema.methods.generateRefreshToken = function () {

    return jwt.sign(
        {
            _id: this._id,
            email: this.email,
            username: this.username
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
    );
};

userSchema.methods.generateTemporaryToken = function () {

    // Generate a temporary token for actions like password reset or email verification.

    // unHashedToken is the plain token that will be sent to the user.

    const unHashedToken = crypto.randomBytes(32).toString("hex");

    // hashedToken is the hashed version of the token that will be stored in the database for verification.
    
    const hashedToken = crypto.createHash("sha256").update(unHashedToken).digest("hex");

    // tokenExpiry is the timestamp indicating when the token will expire.

    const tokenExpiry = Date.now() + 20 * 60 * 1000; // 20 minutes from now

    return {
        unHashedToken,
        hashedToken,
        tokenExpiry
    }
}

export const User = mongoose.model("User", userSchema);







// Hooks in Mongoose

// There is a schema and in this schema there are alot of fields and each field we want to save some data. So everything revolved around saving of the data.

// When we're saving this data, There are certain things that we want just before the saving, We call them pre-save hooks.

// And sometimes we want do things just after the saving, We call them post-save hooks.

// We need to use function keyword instead of arrow functions for pre and post hooks to have the correct `this` context.

// Example of a pre-save hook

// userSchema.pre("save", async function(next) {
//     // Perform actions before saving the user document
//     // For example, you can hash the password here
//     if (this.isModified("password")) {
//         const salt = await bcrypt.genSalt(10);
//         this.password = await bcrypt.hash(this.password, salt);
//     }
//     next();
// });

// Example of a post-save hook

// userSchema.post("save", function (doc, next) {
//     // Perform actions after saving the user document
//     // For example, you can log the saved document
//     console.log("User saved:", doc);
//     next();
// });


// Methods in Mongoose

//  We usually write methods in controller, but there are certain methods which make sense to be attached to the schema itself.

//  These methods can be used on instances of the model, providing reusable functionality related to the model.

// Example of adding a method to the user schema
// userSchema.methods.isPasswordValid = async function (password) {
//     return await bcrypt.compare(password, this.password);
// };

// In our case, somebody saving password in encrypted format. So how can we verify that the password we are entering in the clear text format is correct?

// We can use the isPasswordValid method defined on the schema to compare the entered password with the hashed password stored in the database.