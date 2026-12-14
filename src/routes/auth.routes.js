import { Router } from "express";
import { registerUser, loginUser, logoutUser } from "../controllers/auth.controllers.js";
import { validate } from "../middlewares/validator.middleware.js";
import { userRegisterValidator, userLoginValidator } from "../validators/index.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/register", userRegisterValidator(), validate, registerUser);
router.post("/login", userLoginValidator(), validate, loginUser);
router.post("/logout", verifyJWT, logoutUser);



export default router;

// First, userRegisterValidator() function runs to validate the request body
// Then, validate middleware checks for any validation errors
// Finally, if there are no errors, registerUser controller is executed