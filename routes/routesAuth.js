import { Router } from "express";
import * as authController from "../controllers/authController.js";

const router = Router();

//Rutas para autenticacion
router.get("/signup", authController.renderSignup);
router.post("/signup", authController.handlerSignup);

export default router;
