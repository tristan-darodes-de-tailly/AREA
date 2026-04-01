import connection from '../../config/db';
import { QueryResult } from "pg";
import { Account, getAccountById } from '../account/account.query';

export type Reaction = {
  id: number,
  reaction_name: string,
  reaction_descr: string,
  reaction_param: string,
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
 * Function to add an reaction to the list
 *
 * This function determines if the reaction associated with the given `service_id` in `row`
 * and `account_id` is working. It creates an `Reaction` object containing the reaction's `id`,
 * `action_name`, and the fact that the reaction is working or not.
 * The function returns a promise that resolves with the reaction details.
 *
 * @param row - The row of the query containing info about one reaction.
 * @param account_id - The ID of the account.
 *
 * @returns {Promise<Reaction>} - A promise that resolves with the reaction details.
 */
export const addReaction = (row: any, account_id: number): Promise<Reaction> => {
  return new Promise(async (resolve, reject) => {
    const work_value: boolean = await isActionWorking(row.service_id, account_id);
    let reaction: Reaction = {
      id: row.id,
      reaction_name: row.reaction_name,
      reaction_descr: row.reaction_descr,
      reaction_param: row.reaction_param,
      work: work_value,
    };
    resolve(reaction);
  });
};

/**
 * Function to retrieve `all reactions` from the `reaction` table.
 *
 * This function executes a SELECT query to fetch `all reaction details` from the `reaction` table.
 * It returns a promise that resolves with an array of reaction details.
 *
 * @returns {Promise<Array<any>>} - A promise that resolves with an array containing all reaction details.
 */
export const getAllReaction = (): Promise<Array<any>> => {
  return new Promise((resolve, reject) => {
    connection.query('SELECT id, reaction_name, reaction_descr, service_id, reaction_param FROM reaction', 
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        resolve(results.rows);
      }
    );
  });
};
