import connection from '../../config/db';
import { QueryResult } from "pg";
import { Account, getAccountById } from '../account/account.query';

export type Connect = {
  id: number,
  service_name: string,
  service_descr: string,
  service_img: string,
  service_clr: string,
  connect: boolean
};

const isServiceConnect = async (service_id: number, account_id: number): Promise<boolean> => {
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
 * and `account_id` is working. It creates an `Connect` object containing the action's `id`,
 * `action_name`, and the fact that the action is working or not.
 * The function returns a promise that resolves with the action details.
 *
 * @param row - The row of the query containing info about one action.
 * @param account_id - The ID of the account.
 *
 * @returns {Promise<Connect>} - A promise that resolves with the action details.
 */
export const addServiceConnect = (row: any, account_id: number): Promise<Connect> => {
  return new Promise(async (resolve, reject) => {
    const work_value: boolean = await isServiceConnect(row.id, account_id);
    let action: Connect = {
      id: row.id,
      service_name: row.service_name,
      service_descr: row.service_descr,
      service_img: row.service_img,
      service_clr: row.service_clr,
      connect: work_value,
    };
    resolve(action);
  });
};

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
export const deconnectService = (accountId: number, serviceId: number): Promise<Array<any>> => {
  return new Promise((resolve, reject) => {
    connection.query('DELETE FROM service_access WHERE account_id = $1 AND service_id = $2', [accountId, serviceId],
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        resolve(results.rows);
      }
    );
  });
};
