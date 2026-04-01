import connection from '../../config/db';
import { QueryResult } from "pg";

/**
 * This is the doc comment for file1.ts
 *
 * Specify this is a module comment and rename it to my-module:
 * @module my-module
 */

/**
 * Function to delete Discord access information for a specified account from the `discord_access` table.
 *
 * This function executes a DELETE query to remove the row with the `id` from the `discord_access` table.
 * It returns a promise that resolves with the result of the query.
 *
 * @param id - The id of the account.
 *
 * @returns {Promise<Array<any>>} - A promise that resolves with the result of the DELETE operation.
 */
export const deleteAccessByAccount = (id: number): Promise<Array<any>> => {
  return new Promise((resolve, reject) => {
    connection.query('DELETE FROM service_access WHERE account_id = $1', [id],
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
 * Function to update Discord access token for a specified email in the `discord_access` table.
 *
 * This function executes an UPDATE query to modify the `token` associated with the given `email` in the `discord_access` table.
 * It returns a promise that resolves with the result of the query.
 *
 * @param email - The email associated with the Discord access token.
 * @param token - The Discord access token.
 *
 * @returns {Promise<Array<any>>} - A promise that resolves with the result of the UPDATE operation.
 */
export const updateAccessToken = (email: string, accesToken: string, refresh: string, serviceId: number): Promise<Array<any>> => {
  return new Promise((resolve, reject) => {
    connection.query(
      'UPDATE service_access SET access_token = $1, refresh = $2, lifetime = now() WHERE email = $3 AND service_id = $4', [accesToken, refresh, email, serviceId],
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        // console.log('Account info updated successfully:', results);
        resolve(results.rows);
      }
    );
  });
}

/**
 * Function to store Discord access information in the `discord_access` table.
 *
 * This function executes an INSERT query to add a new row to the `discord_access` table with the provided
 * `account_id`, `mail`, and `token`. It returns a promise that resolves with the result of the insertion.
 *
 * @param account_id - The id of the account to know which account is link to the Discord token.
 * @param mail - The email associated with the Discord access token.
 * @param token - The Discord access token.
 *
 * @returns {Promise<Array<any>>} - A promise that resolves with the result of the INSERT operation.
 */
export const stockAccess = (account_id: number, mail: string, accessToken: string, refresh: string, serviceId: number): Promise<Array<any>> => {
  return new Promise((resolve, reject) => {
    connection.query('INSERT INTO service_access (account_id, email, access_token, refresh, service_id, lifetime) VALUES ($1, $2, $3, $4, $5, now())',
    [account_id, mail, accessToken, refresh, serviceId],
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
 * Function to check if a discord access with the `email` exists in the `discord_access` table.
 *
 * This function executes a SELECT query to determine if there is a discord access with the `email`.
 * It returns a promise that resolves with a boolean indicating the existence of the discord access.
 *
 * @param mail - The gmail of the account.
 *
 * @returns {Promise<boolean>} - A promise that resolves with a boolean indicating the existence of the discord access.
 */
export const isAccessExisting = (mail: string, serviceId: number): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    connection.query('SELECT * FROM service_access WHERE email = $1 AND service_id = $2', [mail, serviceId],
     (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        if (results.rowCount == 0) {
          resolve(false);
        } else {
          resolve(true);
        }
      }
    );
  });
};

/**
 * Function to retrieve the `id` of an account from the `discord_access` table using the `email`.
 *
 * This function executes a SELECT query to fetch the `id` of the account with the `email`.
 * It returns a promise that resolves with the `account id`.
 *
 * @param mail - The gmail of the account.
 *
 * @returns {Promise<number>} - A promise that resolves with the id of the account.
 */
export const getIdByAccessMail = (mail: string, serviceId: number): Promise<number> => {
  return new Promise((resolve, reject) => {
    connection.query('SELECT account_id FROM service_access WHERE email = $1 AND service_id = $2', [mail, serviceId],
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        resolve(results.rows[0]["account_id"]);
      }
    );
  });
};

/**
 * Function to create a new account when login with Discord Oauth2 in the `account` table with the `email`, `password`,`username`, `firstname`, `lastname` and `picture`
 *
 * This function executes an INSERT query to add a new row to the `account` table with the
 * `email`, `password`,`username`, `firstname`, `lastname` and `picture`. It returns a promise that resolves with the result of the insertion.
 *
 * @param mail - The email for the new account.
 * @param pwd - The hashed password for the new account.
 * @param username - The username for the new account.
 * @param firstname - The firstname for the new account.
 * @param lastname - The lastname for the new account.
 * @param picture - The picture for the new account.
 *
 * @returns {Promise<Array<Account>>} - A promise that resolves with the result of the INSERT operation.
 */
export const createAccountLoginOauth2 = (mail: string, pwd: string, username: string): Promise<Array<any>> => {
  return new Promise((resolve, reject) => {
    connection.query('INSERT INTO account (email, pwd, username) VALUES ($1, $2, $3)',
    [mail, pwd, username],
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        resolve(results.rows);
      }
    );
  });
};