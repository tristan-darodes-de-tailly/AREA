import { Request, Response, NextFunction } from "express";
import connection from "../config/db";
import { QueryResult } from "pg";
import { servicesOauth2 } from "../routes/account/loginOauth2";
/**
 * Middleware to check the id of the user in the request param.
 *
 * This function checks whether the incoming request has a valid id of the user.
 *
 * @param req - Express request object containing headers, body, ...
 * @param res - Express response object for sending back the response.
 * @param next - Express next function to call the next middleware
 *
 * @returns void
 */
export const checkAccountId = (req: Request, res: Response, next: NextFunction): void => {
  const id: number = parseInt(req.params.id, 10);

  if (isNaN(Number(id))) {
    res.status(400).json({ "msg": 'Invalid account ID' });
    return;
  }

  connection.query('SELECT * FROM account WHERE id = $1', [id],
  (err: Error | null, results: QueryResult) => {
    if (err) {
      console.error(err);
      res.status(500).json({ "msg": 'Internal Server Error' });
      return;
    }
    if (results.rowCount === 0) {
      res.status(404).json({ "msg": 'Account Not Found' });
    } else {
      next();
    }
  });
};

/**
 * Middleware to check the id of the service in the request param.
 *
 * This function checks whether the incoming request has a valid id of the service.
 *
 * @param req - Express request object containing headers, body, ...
 * @param res - Express response object for sending back the response.
 * @param next - Express next function to call the next middleware
 *
 * @returns void
 */
export const checkServiceId = (req: Request, res: Response, next: NextFunction): void => {
  const id: number = parseInt(req.params.id, 10);

  if (isNaN(Number(id))) {
    res.status(400).json({ "msg": 'Invalid service ID' });
    return;
  }

  connection.query('SELECT * FROM service WHERE id = $1', [id],
  (err: Error | null, results: QueryResult) => {
    if (err) {
      console.error(err);
      res.status(500).json({ "msg": 'Internal Server Error' });
      return;
    }
    if (results.rowCount === 0) {
      res.status(404).json({ "msg": 'Service Not Found' });
    } else {
      next();
    }
  });
};

/**
 * Middleware to check the id of the area in the request param.
 *
 * This function checks whether the incoming request has a valid id of the area.
 *
 * @param req - Express request object containing headers, body, ...
 * @param res - Express response object for sending back the response.
 * @param next - Express next function to call the next middleware
 *
 * @returns void
 */
export const checkAreaId = (req: Request, res: Response, next: NextFunction): void => {
  const id: number = parseInt(req.params.id, 10);

  if (isNaN(Number(id))) {
    res.status(400).json({ "msg": 'Invalid area ID' });
    return;
  }

  connection.query('SELECT * FROM area WHERE id = $1', [id],
  (err: Error | null, results: QueryResult) => {
    if (err) {
      console.error(err);
      res.status(500).json({ "msg": 'Internal Server Error' });
      return;
    }
    if (results.rowCount === 0) {
      res.status(404).json({ "msg": 'Area Not Found' });
    } else {
      next();
    }
  });
};

/**
 * Middleware to check the service in the request param.
 *
 * This function checks whether the incoming request has a valid service.
 *
 * @param req - Express request object containing headers, body, ...
 * @param res - Express response object for sending back the response.
 * @param next - Express next function to call the next middleware
 *
 * @returns void
 */
export const checkService = (req: Request, res: Response, next: NextFunction): void => {
  const service: string = req.params.service;

  if (service in servicesOauth2) {
    next();
  } else {
    res.status(404).json({ "msg": 'Service Not Found' });
  }
};