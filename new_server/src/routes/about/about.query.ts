import connection from '../../config/db';
import { QueryResult } from "pg";

/**
 * Function to retrieve `all actions` from the `action` table.
 *
 * This function executes a SELECT query to fetch `all action details` from the `action` table.
 * It returns a promise that resolves with an array of action details.
 *
 * @returns {Promise<Array<any>>} - A promise that resolves with an array containing all action details.
 */
export const getAllService = (): Promise<Array<any>> => {
    return new Promise((resolve, reject) => {
      connection.query('SELECT * FROM service',
        (err: Error | null, results: QueryResult) => {
          if (err) {
            return reject(err);
          }
          resolve(results.rows);
        }
      );
    });
  };

/**
 * Function to retrieve `all actions` from the `action` table.
 *
 * This function executes a SELECT query to fetch `all action details` from the `action` table.
 * It returns a promise that resolves with an array of action details.
 *
 * @returns {Promise<Array<any>>} - A promise that resolves with an array containing all action details.
 */
export const getActionById = (id: number): Promise<Array<any>> => {
  return new Promise((resolve, reject) => {
    connection.query('SELECT action_name as name, action_descr as description FROM action WHERE service_id = $1', [id],
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        resolve(results.rows);
      }
    );
  });
};

/**
 * Function to retrieve `all actions` from the `action` table.
 *
 * This function executes a SELECT query to fetch `all action details` from the `action` table.
 * It returns a promise that resolves with an array of action details.
 *
 * @returns {Promise<Array<any>>} - A promise that resolves with an array containing all action details.
 */
export const getReactionById = (id: number): Promise<Array<any>> => {
  return new Promise((resolve, reject) => {
    connection.query('SELECT reaction_name as name, reaction_descr as description FROM reaction WHERE service_id = $1', [id],
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        resolve(results.rows);
      }
    );
  });
};