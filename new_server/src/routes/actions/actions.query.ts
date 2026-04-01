import connection from '../../config/db';
import { QueryResult } from "pg";
import { Account, getAccountById } from '../account/account.query';

export type Action = {
  id: number,
  action_name: string,
  action_descr: string,
  action_param: string,
  work: boolean
};

const isActionWorking = async (service_id: number, account_id: number): Promise<boolean> => {
  if (service_id <= 5) {
    return true;
  } else {
    if (service_id == 6) {
      const accountInfo: Account = await getAccountById(account_id);
      if (accountInfo.tel != null && accountInfo.tel != "") {
        return true;
      } else {
        return false;
      }
    }
    return new Promise((resolve, reject) => {
      connection.query(`SELECT id FROM service_access WHERE account_id = $1 AND service_id = $2`, [account_id, service_id],
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        if (results.rowCount == 0) {
          resolve(false);
        } else {
          resolve(true);
        }
      });
    });
  }
};

/**
 * Function to add an action to the list
 *
 * This function determines if the action associated with the given `service_id` in `row`
 * and `account_id` is working. It creates an `Action` object containing the action's `id`,
 * `action_name`, and the fact that the action is working or not.
 * The function returns a promise that resolves with the action details.
 *
 * @param row - The row of the query containing info about one action.
 * @param account_id - The ID of the account.
 *
 * @returns {Promise<Action>} - A promise that resolves with the action details.
 */
export const addAction = (row: any, account_id: number): Promise<Action> => {
  return new Promise(async (resolve, reject) => {
    const work_value: boolean = await isActionWorking(row.service_id, account_id);
    let action: Action = {
      id: row.id,
      action_name: row.action_name,
      action_descr: row.action_descr,
      action_param: row.action_param,
      work: work_value,
    };
    resolve(action);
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
export const getIntervelActionbyId = (id: number): Promise<string> => {
  return new Promise((resolve, reject) => {
    connection.query('SELECT cron_interval FROM action WHERE id = $1', [id],
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        resolve(results.rows[0]["cron_interval"]);
      }
    );
  });
};

// /**
//  * Function to retrieve `all actions` from the `action` table.
//  *
//  * This function executes a SELECT query to fetch `all action details` from the `action` table.
//  * It returns a promise that resolves with an array of action details.
//  *
//  * @returns {Promise<Array<any>>} - A promise that resolves with an array containing all action details.
//  */
// export const getMessageActionbyId = (id: number): Promise<string> => {
//   return new Promise((resolve, reject) => {
//     connection.query('SELECT message FROM action_message WHERE id = $1', [id],
//       (err: Error | null, results: QueryResult) => {
//         if (err) {
//           return reject(err);
//         }
//         resolve(results.rows[0]["message"]);
//       }
//     );
//   });
// };

/**
 * Function to retrieve `all actions` from the `action` table.
 *
 * This function executes a SELECT query to fetch `all action details` from the `action` table.
 * It returns a promise that resolves with an array of action details.
 *
 * @returns {Promise<Array<any>>} - A promise that resolves with an array containing all action details.
 */
export const getAllAction = (): Promise<Array<any>> => {
  return new Promise((resolve, reject) => {
    connection.query('SELECT id, action_name, action_descr, service_id, action_param FROM action',
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        resolve(results.rows);
      }
    );
  });
};
