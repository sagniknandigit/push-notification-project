import { Router } from "express";
import deviceRegisterController from "../controllers/deviceRegister.controller.js";
import deviceUpdateTokenController from "../controllers/deviceUpdateToken.controller.js";
import deviceDeleteController from "../controllers/deviceDelete.controller.js";
import verify_jwt from '../components/verify_jwt.js';

const deviceRouter = Router();

deviceRouter.post('/register',verify_jwt, deviceRegisterController);
deviceRouter.patch('/update-token',verify_jwt, deviceUpdateTokenController);
deviceRouter.delete('/logout',verify_jwt, deviceDeleteController);

export default deviceRouter;

