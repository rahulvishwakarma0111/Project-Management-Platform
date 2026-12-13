import { Router } from "express";
import { registerUser, loginUser } from "../controllers/auth.controllers.js";
import { validate } from "../middlewares/validator.middleware.js";
import { userRegisterValidator, userLoginValidator } from "../validators/index.js";

const router = Router();

router.post("/register", userRegisterValidator(), validate, registerUser);
router.post("/login", userLoginValidator(), validate, loginUser);



export default router;

// First, userRegisterValidator() function runs to validate the request body
// Then, validate middleware checks for any validation errors
// Finally, if there are no errors, registerUser controller is executed