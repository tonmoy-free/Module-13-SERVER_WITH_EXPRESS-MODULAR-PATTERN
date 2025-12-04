import express from "express";
import { userControllers } from "../user/user.controller";
import { todoController } from "./todo.controller";

const router = express.Router();

router.post("/", todoController.createTodo);

export const todoRoutes = router;