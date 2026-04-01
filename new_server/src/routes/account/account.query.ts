import connection from '../../config/db';
import { QueryResult } from "pg";

export type Account = {
  id: number,
  email: string,
  username: string,
  firstname: string,
  lastname: string,
  tel: string,
  picture: string,
};

/**
 * Function to delete an account from the `account` table by its `id`.
 *
 * This function executes a DELETE query to remove a row with `id` from the `account` table.
 * It returns a promise that resolves with the result of the query.
 *
 * @param id - The id of the account.
 *
 * @returns {Promise<Array<Account>>} - A promise that resolves with the result of the DELETE operation.
 */
export const deleteAccountById = (id: number): Promise<Array<Account>> => {
  return new Promise((resolve, reject) => {
    connection.query('DELETE FROM account WHERE id = $1', [id],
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
 * Function to update the `password` for an account in the `account` table using the `email`.
 *
 * This function executes an UPDATE query to change the `password` for the account with the `email`.
 * It returns a promise that resolves with the result of the query.
 *
 * @param email - The email of the account.
 * @param pwd - The password for the account.
 *
 * @returns {Promise<Array<Account>>} - A promise that resolves with the result of the UPDATE operation.
 */
export const updatePaswordByMail = (email: string, pwd: string): Promise<Array<Account>> => {
  return new Promise((resolve, reject) => {
    connection.query('UPDATE account SET pwd = $1 WHERE email = $2', [pwd, email],
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        resolve(results.rows);
      }
    );
  });
}

/**
 * Function to update the account's password in the `account` table using the `id`.
 *
 * This function executes an UPDATE query to modify the `email`, `password`,`username`, `firstname`, `lastname for the account 
 * with the `id`. It returns a promise that resolves with the result of the query.
 *
 * @param id - The id of the account.
 * @param pwd - The password for the account.
 * 
 * @returns {Promise<Array<Account>>} - A promise that resolves with the result of the UPDATE operation.
 */
export const updateAccountPwd = (id: number, pwd: string): Promise<Array<Account>> => {
  return new Promise((resolve, reject) => {
    connection.query(
      'UPDATE account SET pwd = $1 WHERE id = $2', [pwd, id],
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        resolve(results.rows);
      }
    );
  });
}

/**
 * Function to update the account information in the `account` table using the `id`.
 *
 * This function executes an UPDATE query to modify the `email`, `username`, `firstname`, `lastname for the account 
 * with the `id`. It returns a promise that resolves with the result of the query.
 *
 * @param id - The id of the account.
 * @param email - The email for the account.
 * @param username - The username for the account.
 * @param firstname - The firstname for the account.
 * @param lastname - The lastname for the account.
 * @param tel - The tel of the account.
 *
 * @returns {Promise<Array<Account>>} - A promise that resolves with the result of the UPDATE operation.
 */
export const updateAccountInfo = (id: number, email: string, username: string, firstname: string, lastname: string, tel: string): Promise<Array<Account>> => {
  return new Promise((resolve, reject) => {
    connection.query(
      'UPDATE account SET email = $1, username = $2, firstname = $3, lastname = $4, tel = $5 WHERE id = $6',
      [email, username, firstname, lastname, tel, id],
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        resolve(results.rows);
      }
    );
  });
}

/**
 * Function to retrieve an account profil from the `account` table by its `id`.
 *
 * This function executes a SELECT query to fetch `id`, `username` and `picture` of an account by the `id`.
 * It returns a promise that resolves with the account details.
 *
 * @param id - The id of the account.
 *
 * @returns {Promise<Account>} - A promise that resolves with the account details.
 */
export const getAccountProfilById = (id: number): Promise<any> => {
  return new Promise((resolve, reject) => {
    connection.query('SELECT id, username, picture FROM account WHERE id = $1', [id], 
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        resolve(results.rows[0]);
      }
    );
  });
};

/**
 * Function to retrieve an account from the `account` table by its `id`.
 *
 * This function executes a SELECT query to fetch the `account details` by the `id`.
 * It returns a promise that resolves with the account details.
 *
 * @param id - The id of the account.
 *
 * @returns {Promise<Account>} - A promise that resolves with the account details.
 */
export const getAccountById = (id: number): Promise<Account> => {
  return new Promise((resolve, reject) => {
    connection.query('SELECT id, email, username, firstname, lastname, tel, picture FROM account WHERE id = $1', [id], 
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        resolve(results.rows[0]);
      }
    );
  });
};

/**
 * Function to retrieve the `id` of an account from the `account` table using the `email`.
 *
 * This function executes a SELECT query to fetch the `id` of the account with the `email`.
 * It returns a promise that resolves with the `account id`.
 *
 * @param mail - The email of the account.
 *
 * @returns {Promise<number>} - A promise that resolves with the id of the account.
 */
export const getIdByMail = (mail: string): Promise<number> => {
  return new Promise((resolve, reject) => {
    connection.query('SELECT id FROM account WHERE email = $1', [mail], 
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        resolve(results.rows[0]["id"]);
      }
    );
  });
};

/**
 * Function to retrieve `all accounts` from the `account` table.
 *
 * This function executes a SELECT query to fetch `all account details` from the `account` table.
 * It returns a promise that resolves with an array of account details.
 *
 * @returns {Promise<Array<Account>>} - A promise that resolves with an array containing all account details.
 */
export const getAllAccount = (): Promise<Array<Account>> => {
  return new Promise((resolve, reject) => {
    connection.query('SELECT id, email, username, firstname, lastname, tel, picture FROM account', 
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
 * Function to check if an account with the `email` exists in the `account` table.
 *
 * This function executes a SELECT query to determine if there is an account with the `email`.
 * It returns a promise that resolves with a boolean indicating the existence of the account.
 *
 * @param mail - The email of the account.
 *
 * @returns {Promise<boolean>} - A promise that resolves with a boolean indicating the existence of the account.
 */
export const isAccountExisting = (mail: string): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    connection.query('SELECT id, email, username, firstname, lastname, picture FROM account WHERE email = $1', [mail],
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
 * Function to check if an account with the `username` exists in the `account` table.
 *
 * This function executes a SELECT query to determine if there is an account with the `username`.
 * It returns a promise that resolves with a boolean indicating the existence of the account.
 *
 * @param username - The username of the account.
 *
 * @returns {Promise<boolean>} - A promise that resolves with `true` if the account exists, or `false` otherwise.
 */
export const isUsernameExisting = (username: string): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    connection.query('SELECT id, email, username, firstname, lastname, picture FROM account WHERE username = $1', [username],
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
 * Function to create a new account in the `account` table with the `email`, `password`,`username`, `firstname`, `lastname`.
 *
 * This function executes an INSERT query to add a new row to the `account` table with the
 * `email`, `password`,`username`, `firstname`, `lastname`. It returns a promise that resolves with the result of the insertion.
 *
 * @param mail - The email for the new account.
 * @param pwd - The hashed password for the new account.
 * @param username - The username for the new account.
 * @param firstname - The firstname for the new account.
 * @param lastname - The lastname for the new account.
 *
 * @returns {Promise<Array<Account>>} - A promise that resolves with the result of the INSERT operation.
 */
export const createAccount = (mail: string, pwd: string, username: string, firstname: string, lastname: string): Promise<Array<Account>> => {
  return new Promise((resolve, reject) => {
    connection.query('INSERT INTO account (email, pwd, username, firstname, lastname) VALUES ($1, $2, $3, $4, $5)',
    [mail, pwd, username, firstname, lastname],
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
 * Function to create a new account when login with Google Oauth2 in the `account` table with the `email`, `password`,`username`, `firstname`, `lastname` and `picture`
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
export const createAccountGoogleLogin = (mail: string, pwd: string, username: string, firstname: string, lastname: string, picture: string): Promise<Array<Account>> => {
  return new Promise((resolve, reject) => {
    connection.query('INSERT INTO account (email, pwd, username, firstname, lastname, picture) VALUES ($1, $2, $3, $4, $5, $6)',
    [mail, pwd, username, firstname, lastname, picture],
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        resolve(results.rows);
      }
    );
  });
};
