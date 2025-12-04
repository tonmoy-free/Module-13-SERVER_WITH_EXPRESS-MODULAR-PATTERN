import express, { NextFunction, Request, response, Response } from "express";
import config from "./config";
import initDB, { pool } from "./config/db";
import logger from "./middleware/logger";
import { userRoutes } from "./modules/user/user.routes";
import { todoRoutes } from "./modules/todo/todo.routes";
import { authRouter } from "./modules/auth/auth.routes";




const app = express()


//parser
app.use(express.json());
// app.use(express.urlencoded());


// initializing DB
initDB();

// logger middleware





app.get('/', logger, (req: Request, res: Response) => {
    res.send("Hello Next Level Developers!")
})


//users CRUD
app.use("/users", userRoutes)


// todos crud
app.use("/todos", todoRoutes)


app.get("/todos", async (req: Request, res: Response) => {
    try {
        const result = await pool.query(`SELECT * FROM todos`);

        res.status(200).json({
            success: true,
            message: "Todos retrieved successfully",
            data: result.rows,
        })

    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: err.message,
            details: err
        })
    }
});

//auth routes
app.use("/auth", authRouter)





app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
        path: req.path,
    })
})



export default app;
