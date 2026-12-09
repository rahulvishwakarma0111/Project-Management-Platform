import apiResponse from "../utils/api-response.js";
import asyncHandler from "../utils/async-handler.js";
const { ApiResponse } = apiResponse;

// export const healthCheck = async (req, res, next) => {

//     try {
        
//         const user = await someDatabaseCallToGetUser(); // Replace with actual database call

//         res
//         .status(200)
//         .json(new ApiResponse(200, { message: "Health check passed" }));

//     } catch (error) {
//         next(error);

//         // Pass the error to the next middleware for centralized error handling
//     }
// } 

export const healthCheck = asyncHandler(async (req, res, next) => {

    res
    .status(200)
    .json(new ApiResponse(200, { message: "Health check passed" }));

});

export default healthCheck;






//  Always remember two things when we talking to an database 
// 1. Database may throw errors, so always handle exceptions properly.
// 2. Database is in another continent that means it will take some time that means we have to awit for it so always use async/await or proper promise handling when interacting with the database.

// Aviod too many try catch 