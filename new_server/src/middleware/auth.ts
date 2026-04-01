import { Request, Response, NextFunction } from "express";
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Middleware to check the API key in the request headers.
 *
 * This function checks whether the incoming request has a valid API key.
 *
 * @param req - Express request object containing headers, body, ...
 * @param res - Express response object for sending back the response.
 * @param next - Express next function to call the next middleware
 *
 * @returns void
 */
export const checkApiKey = (req: Request, res: Response, next: NextFunction): void => {
    const apiKey = req.headers['api_key'] as string | undefined;

    if (apiKey) {
        if (apiKey === process.env.API_KEY_VALUE) {
            next();
        } else {
            res.status(401).json({ "msg": "Api key is not valid" });
        }
    } else {
        res.status(401).json({ "msg": "No api key, authorization denied" });
    }
}

/**
 * Middleware to check the access token in the request headers.
 *
 * This function checks whether the incoming request has a valid Access Token.
 *
 * @param req - Express request object containing headers, body, ...
 * @param res - Express response object for sending back the response.
 * @param next - Express next function to call the next middleware
 *
 * @returns void
 */
export const checkAccessToken = (req: Request, res: Response, next: NextFunction): void => {
    try {
        const token = req.headers['access_token'] as string | undefined;

        if (token) {
            const decoded = jwt.verify(token, process.env.JWT_SECRET as string);
            next();
        } else {
            res.status(401).json({ "msg": "No access token provided" });
        }
    } catch (err: any | unknown) {
        res.status(500).json({ "msg": `Access token error: ${err.message}` });
    }
}
