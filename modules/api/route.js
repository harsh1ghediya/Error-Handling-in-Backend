import express from "express";
import userController from "./controllers/userController.js";
import catchAsync from "../../utils/catchAsync.js";
const router = express.Router();

router.get("/hello",catchAsync(userController.hello));





export default router;
