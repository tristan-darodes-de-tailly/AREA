import { Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
import connection from '../../config/db';
import { QueryResult } from "pg";

dotenv.config();

/**
 * Function to create a JWT token during OAuth2 login.
 *
 * This function generates a JWT access token with the `id` and `username` as payload. 
 * It signs the token using a secret key from the environment variable `JWT_SECRET` and sets 
 * the token to expire in 6 hours. The token and account id is then sent in the response.
 *
 *
 * @param res - Express response object for sending back the response.
 * @param id - The id of the user.
 * @param username - The username of the user.
 *
 * @returns void
 */
export const createTokenWhenOauth2 = (res: Response, id: number, username: string): void => {
  console.log(`inside token ${username} accountId ${id}`);
  const payload: string | object | Buffer = {
      userId: id,
      username: username,
  };
  const options: jwt.SignOptions = {
      expiresIn: '6h'
  };
  const secret = process.env.JWT_SECRET as jwt.Secret;
  if (secret) {
    const token: string = jwt.sign(payload, secret, options);
    res.json({"access_token": token});
  } else {
    res.status(500).json({ "msg": "No jwt secret, can't create jwt token" });
  }
}

//function to create jwt token
const createToken = (res: Response, id: number, username: string): void => {
  const payload: string | object | Buffer = {
    userId: id,
    username: username,
  };
  const options: jwt.SignOptions = {
      expiresIn: '6h'
  };
  const secret = process.env.JWT_SECRET as jwt.Secret | undefined;
  if (secret) {
    const token: string = jwt.sign(payload, secret, options);
    res.json({"access_token": token});
  } else {
    res.status(500).json({ "msg": "No jwt secret, can't create jwt token" });
  }
}

/**
 * Function to handle login by checking the provided email and password,
 * and creates an associated token if the credentials are valid.
 *
 * This function send a query to the database to find an account with the specified email. 
 * It then compares the provided password with the stored hashed password. If they match, 
 * it generates a JWT token and returns it in the response.
 *
 * @param res - Express response object for sending back the response.
 * @param email - The email address given by the user.
 * @param pwd - The password given by the user.
 *
 * @returns void
 */
export const login = (res: Response, email: string, pwd: string): void => {
  connection.query('SELECT * FROM account WHERE email = $1', [email],
  (err: Error | null, results: QueryResult) => {
        if (results.rowCount == 0) {
          res.status(500).json({"msg": "Invalid credentials"});
          return;
        }
        // res.send(results.rows[0]["pwd"]);
        const isMatch: boolean = bcrypt.compareSync(pwd, results.rows[0]["pwd"]);
        if (isMatch) {
            createToken(res, results.rows[0]["id"], results.rows[0]["email"]);
        } else {
            res.status(500).json({"msg": "Invalid credentials"});
        }
      }
  );
};