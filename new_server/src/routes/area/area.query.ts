import connection from '../../config/db';
import { QueryResult } from "pg";

export type Area = {
  id: number,
  account_id: number,
  action_id: number,
  reaction_id: number,
  reaction_name: string,
  reaction_descr: string,
  reaction_param: any,
  action_name: string,
  action_descr: string,
  action_param: any,
};

/**
 * Function to delete an area from the ` area` table by its `id`.
 *
 * This function executes a DELETE query to remove a row with `id` from the `area` table.
 * It returns a promise that resolves with the result of the query.
 *
 * @param id - The id of the area.
 *
 * @returns {Promise<Array<Area>>} - A promise that resolves with the result of the DELETE operation.
 */
export const deleteAreaById = (id: number): Promise<Array<Area>> => {
  return new Promise((resolve, reject) => {
    connection.query('DELETE FROM area WHERE id = $1', [id],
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
 * Function to update the area in the `area` table using the `id`.
 *
 * This function executes an UPDATE query to change the  area with the `id`.
 * It returns a promise that resolves with the result of the query.
 *
 * @param id - The id of the area.
 * @param action_id - The id of the action of this area.
 * @param area_id - The id of the action of this area.
 *
 * @returns {Promise<Array<Area>>} - A promise that resolves with the result of the UPDATE operation.
 */
export const updateAreaById = (id: number, action_id: number, area_id: number): Promise<Array<Area>> => {
  return new Promise((resolve, reject) => {
    connection.query('UPDATE area SET action_id = $1, reaction_id = $2 WHERE id = $3', [action_id, area_id, id],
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
 * Function to create a area in the `area` table.
 *
 * This function executes an INSERT query to insert a row in the area table with the `account_id`, `action_id` and `area_id`.
 * It returns a promise that resolves with the result of the query.
 *
 * @param account_id - The id of the account link to this area.
 * @param action_id - The id of the action of this area.
 * @param area_id - The id of the action of this area.
 *
 * @returns {Promise<Array<Area>>} - A promise that resolves with the result of the INSERT operation.
 */
export const createArea = (account_id: number, action_id: number, reaction_id: number, action_param: number, reaction_param: number): Promise<Array<Area>> => {
  return new Promise((resolve, reject) => {
    connection.query('INSERT INTO area (account_id, action_id, reaction_id, action_param, reaction_param) VALUES ($1, $2, $3, $4, $5)',
    [account_id, action_id, reaction_id, action_param, reaction_param],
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
 * Function to retrieve `all area` of one account from the `area` table using `account_id`.
 *
 * This function executes a SELECT query to fetch `all area details` of one account using his id from the `area` table.
 * It returns a promise that resolves with an array of area details.
 *
 * @returns {Promise<Array<Area>>} - A promise that resolves with an array containing all area details.
 */
export const getAllAreaByAccount = (account_id: number): Promise<Array<Area>> => {
  return new Promise((resolve, reject) => {
    const wanted_cols: string = "a.id, a.account_id, a.action_id, a.reaction_id, r.reaction_name, r.reaction_descr, a.reaction_param, t.action_name, t.action_descr, a.action_param, s.service_clr"
    const links_tab: string = "inner join reaction r on a.reaction_id = r.id inner join action t on a.action_id = t.id inner join service s ON t.service_id = s.id"
    connection.query(`SELECT ${wanted_cols} from area a ${links_tab} WHERE account_id = $1`, [account_id],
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
 * Function to retrieve `all area` from the `area` table.
 *
 * This function executes a SELECT query to fetch `all area details` from the `area` table.
 * It returns a promise that resolves with an array of area details.
 *
 * @returns {Promise<Array<Area>>} - A promise that resolves with an array containing all area details.
 */
export const getAllArea = (): Promise<Array<Area>> => {
  return new Promise((resolve, reject) => {
    const wanted_cols: string = "a.id, a.account_id, a.action_id, a.reaction_id, r.reaction_name, r.reaction_descr, a.reaction_param, t.action_name, t.action_descr, a.action_param, s.service_clr"
    const links_tab: string = "inner join reaction r on a.reaction_id = r.id inner join action t on a.action_id = t.id inner join service s ON t.service_id = s.id"
    connection.query(`SELECT ${wanted_cols} from area a ${links_tab}`,
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        resolve(results.rows);
      }
    );
  });
};

// /**
//  * Function to add `all timer` from the `timer` table.
//  *
//  * This function executes a INSERT query to fetch `all timer details` from the `timer` table.
//  * It returns a promise that resolves with an array of timer details.
//  *
//  * @returns {Promise<void>} - A promise that resolves with an array containing all timer details.
//  */
// export const InsertTimer = (id: number, currentTime: any): Promise<void> => {
//   return new Promise((resolve, reject) => {
//     connection.query('INSERT INTO timer (year, month, day, hour, minute, seconds, area_id) VALUES ($1, $2, $3, $4, $5, $6, $7)',
//     [currentTime.year, currentTime.month, currentTime.day, currentTime.hour, currentTime.minute, currentTime.seconds, id],
//       (err: Error | null, results: QueryResult) => {
//         if (err) {
//           return reject(err);
//         }
//         resolve();
//       });
//   });
// };