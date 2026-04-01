import connection from '../../config/db';
import { QueryResult } from "pg";

export type Service = {
  id: number,
  service_name: string,
  service_descr: string,
  service_img: string,
  service_clr: string,
  service_banner: string,
};

export type Action = {
  id: number,
  action_name: string,
  action_descr: string,
  action_param: string,
  service_clr: string,
}

export type Reaction = {
  id: number,
  reaction_name: string,
  reaction_descr: string,
  reaction_param: string,
  service_clr: string,
}

/**
 * Function to retrieve all reaction from the `reaction` table by its `service_id`.
 *
 * This function executes a SELECT query to fetch the `reaction details` by the `service_id`.
 * It returns a promise that resolves with the reaction details.
 *
 * @param id - The id of the service.
 *
 * @returns {Promise<Array<Reaction>>} - A promise that resolves with an array containing the actions details.
 */
export const getAllReactionByService = (id: number): Promise<Array<Reaction>> => {
  return new Promise((resolve, reject) => {
    const wanted_cols: string = "r.id, r.reaction_name, r.reaction_descr, r.reaction_param, s.service_clr"
    const links_tab: string = "INNER JOIN service s ON r.service_id = s.id"
    connection.query(`SELECT ${wanted_cols} FROM reaction r ${links_tab} WHERE r.service_id = $1`, [id], 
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
 * Function to retrieve all action from the `action` table by its `service_id`.
 *
 * This function executes a SELECT query to fetch the `action details` by the `service_id`.
 * It returns a promise that resolves with the action details.
 *
 * @param id - The id of the service.
 *
 * @returns {Promise<Array<Action>>} - A promise that resolves with an array containing the actions details.
 */
export const getAllActionByService = (id: number): Promise<Array<Action>> => {
  return new Promise((resolve, reject) => {
    const wanted_cols: string = "a.id, a.action_name, a.action_descr, a.action_param, s.service_clr"
    const links_tab: string = "INNER JOIN service s ON a.service_id = s.id"
    connection.query(`SELECT ${wanted_cols} FROM action a ${links_tab} WHERE a.service_id = $1`, [id], 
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
 * Function to retrieve `all services` from the `service` table.
 *
 * This function executes a SELECT query to fetch `all service details` from the `service` table.
 * It returns a promise that resolves with an array of service details.
 *
 * @returns {Promise<Array<Service>>} - A promise that resolves with an array containing all service details.
 */
export const getServiceById = (id: number): Promise<Service> => {
  return new Promise((resolve, reject) => {
    connection.query('SELECT * FROM service WHERE id = $1', [id],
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
 * Function to retrieve `all services` from the `service` table.
 *
 * This function executes a SELECT query to fetch `all service details` from the `service` table.
 * It returns a promise that resolves with an array of service details.
 *
 * @returns {Promise<Array<Service>>} - A promise that resolves with an array containing all service details.
 */
export const getAllService = (): Promise<Array<Service>> => {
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
