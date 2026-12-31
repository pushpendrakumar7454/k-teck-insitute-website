
import { body, validationResult } from 'express-validator';

// Register Validator
export const authRegisterValidator = [

    body("name")
        .trim()
        .notEmpty().withMessage("Name is required")
        .isLength({ min: 2, max: 30 })
        .withMessage("Name must be between 2 and 30 characters"),

    body("email")
        .trim()
        .notEmpty().withMessage("Email is required")
        .isEmail().withMessage("Enter a valid email")
        .isLength({ min: 5, max: 100 })
        .withMessage("Email must be between 5 and 100 characters"),

    body("number")
        .trim()
        .notEmpty().withMessage("Number is required")
        .isMobilePhone("en-IN")
        .withMessage("Enter a valid mobile number"),

    body("password")
        .notEmpty().withMessage("Password is required")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters long"),

    (req, res, next) => {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        next();
    }

];


// Login Validator
export const authLoginValidator = [

    body("email")
        .trim()
        .notEmpty().withMessage("Email is required")
        .isEmail().withMessage("Enter a valid email"),

    body("password")
        .notEmpty().withMessage("Password is required")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters long"),

    (req, res, next) => {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array()
            });
        }

        next();
    }

];
