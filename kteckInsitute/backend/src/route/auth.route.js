
import { Router } from "express";

import {
    authLoginController,
    authLogoutController,
    authMeController,
    authRefreshController,
    authRegisterController
} from "../controllers/auth.controller.js";

import {
    authLoginValidator,
    authRegisterValidator
} from "../validator/auth.validator.js";

import { authMiddleware } from "../middleware/auth.middleware.js";


const router = Router();


// REGISTER
router.post(
    "/register",
    authRegisterValidator,
    authRegisterController
);


// LOGIN
router.post(
    "/login",
    authLoginValidator,
    authLoginController
);


// AUTH ME
router.get(
    "/me",
    authMiddleware,
    authMeController
);


// REFRESH TOKEN
router.post(
    "/refresh",
    authRefreshController
);


// LOGOUT
router.post(
    "/logout",
    authLogoutController
);


export default router;
