import { Request, Response } from "express";
import bcrypt from "bcryptjs";
// import users from "../data/users.json";
import { User } from "../types/user";
import {readFile, writeFile} from "fs/promises";
import path from "path";
import jwt from "jsonwebtoken";





export const registerUser = async (req: Request, res: Response) => {

    try{

        const usersFilePath = path.join(__dirname, "../data/users.json");

        const data = await readFile(usersFilePath, "utf-8");
        const users: User[] = JSON.parse(data);


        const { fullName, email, password, phoneNumber, address } = req.body;

        const existingUser = users.find((user) => user.email === email);

        if (existingUser) {
            return res.status(409).json({
                message: "Email is already registered!"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser: User = {
            id: Date.now().toString(),
            fullName,
            email,
            password: hashedPassword,
            phoneNumber,
            address
        };

        users.push(newUser);

        await writeFile(
            usersFilePath,
            JSON.stringify(users, null, 2),
            "utf-8"
        );


        res.status(201).json({
            message: "New user created",
            email: newUser.email,
            id: newUser.id
        });
    }
    catch(error){
        return res.status(500).json({
            message : "Internal Server Error!"
        })
    }
};




export const loginUser = async (req : Request, res : Response ) => {
    try{
        const usersFilePath = path.join(__dirname, "../data/users.json");
        const data = await readFile(usersFilePath, "utf-8");
        const {email, password} = req.body;
        const users: User[] = JSON.parse(data);
        const foundUser = users.find((user) => user.email === email);
        if(!foundUser){
            return res.status(401).json({
                message : "Invalid credentials"
            })
        }
        const isPasswordValid = await bcrypt.compare(password, foundUser.password);
        if(!isPasswordValid){
            return res.status(401).json({
                message : "Invalid credentials"
            })
        }
        const token = jwt.sign(
            {id : foundUser.id},
            process.env.JWT_SECRET!,
            {expiresIn : "1d"}
        )
        return res.status(200).json({
            message : "Login Successfull!",
            token,
            user : {
                id : foundUser.id,
                fullName : foundUser.fullName,
                email : foundUser.email
            }
        })

    }
    catch(error){
        res.status(500).json({
            message : "Internal Server Error!"
        })
    }
}


export const getProfile = async (req : Request, res : Response) => {

    try{
        const usersFilePath = path.join(__dirname, "../data/users.json");

        const data = await readFile(usersFilePath, "utf-8");
        const users: User[] = JSON.parse(data);
        const user = users.find((user) => user.id === req.userId);
        if(!user){
            return res.status(404).json({
                message : "User not found!"
            })
        }
        const { password, ...userWithoutPassword} = user;

        return res.status(200).json({
            user : userWithoutPassword
        });
    }
    catch(error){
        return res.status(500).json({
            message : "Internal Server Error!"
        });
    }

}