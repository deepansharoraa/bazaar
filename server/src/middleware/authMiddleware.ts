import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const authenticateUser = (
    req : Request,
    res : Response,
    next : NextFunction
) => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.split(" ")[1];
    if(!token){
        return res.status(401).json({
            message : "Access denied. No token provided"
        })
    }
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET!) as {id : string};
        req.userId = decoded.id;
        next();
    }
    catch(error){
        return res.status(401).json({
            message : "Invalid or expired token"
        })
    }

}