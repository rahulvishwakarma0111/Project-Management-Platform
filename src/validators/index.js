import { body } from 'express-validator';

const userRegisterValidator = () => {

    return [
        body('username')
            .trim()
            .notEmpty()
            .withMessage('Username is required')
            .isLowercase()
            .withMessage('Username must be lowercase')
            .isLength({ min: 3 })
            .withMessage('Username must be at least 3 characters long'),

        body('email')
            .trim()
            .notEmpty()
            .withMessage('Email is required')
            .isEmail()
            .withMessage('Email must be valid'),

        body('password')
            .notEmpty()
            .withMessage('Password is required')
            .isLength({ min: 8 })
            .withMessage('Password must be at least 8 characters long'),
        body('fullName')
            .optional()
            .trim()
    ]
}

const userLoginValidator = () => {

    return [
        body('email')
            .trim()
            .notEmpty()
            .withMessage('Email is required')
            .isEmail()
            .withMessage('Email must be valid'),
        body('password')
            .notEmpty()
            .withMessage('Password is required')
    ]
}

export { userRegisterValidator, userLoginValidator };
