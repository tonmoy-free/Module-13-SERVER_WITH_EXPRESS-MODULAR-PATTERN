import { Request, Response } from "express";
import { pool } from "../../config/db";
import { userService } from "./user.service";

const createUser = async (req: Request, res: Response) => {
    // const { name, email , password } = req.body;

    try {
        const result = await userService.createUser(req.body);
        // console.log(result.rows[0])

        // res.send({ message: "data inserted" })
        res.status(201).json({
            success: false,
            message: "Data Inserted Success Fully",
            data: result.rows[0],
        })
    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: err.message
        })
    }

};

const getUser = async (req: Request, res: Response) => {
    try {
        const result = await userService.getUser();

        res.status(200).json({
            success: true,
            message: "Users retrieved successfully",
            data: result.rows,
        })

    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: err.message,
            details: err
        })
    }
};

const getSingleuser = async (req: Request, res: Response) => {
    // console.log(req.params.id);
    try {
        const result = await userService.getSingleuser(req.params.id! as string);

        if (result.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: "User not found",
            })
        } else {
            res.status(200).json({
                success: true,
                message: "User fetched successfully",
                data: result.rows[0],
            })
        }
    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: err.message,
            details: err
        })
    }

};

const updateUser = async (req: Request, res: Response) => {
    // console.log(req.params.id);
    const { name, email } = req.body;
    try {
        const result = await userService.updateUser(name, email, req.params.id!)

        if (result.rows.length === 0) {
            res.status(404).json({
                success: false,
                message: "User not found",
            })
        } else {
            res.status(200).json({
                success: true,
                message: "User updated successfully",
                data: result.rows[0],
            })
        }
    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: err.message,
            details: err
        })
    }

};

const deleteUser = async (req: Request, res: Response) => {
    // console.log(req.params.id);
    try {
        const result = await userService.deleteUser(req.params.id!)

        if (result.rowCount === 0) {
            res.status(404).json({
                success: false,
                message: "User not found",
            })
        } else {
            res.status(200).json({
                success: true,
                message: "User deleted successfully",
                data: result.rows[0],
            })
        }
    } catch (err: any) {
        res.status(500).json({
            success: false,
            message: err.message,
            details: err
        })
    }

}


export const userControllers = {
    createUser,
    getUser,
    getSingleuser,
    updateUser,
    deleteUser,
}