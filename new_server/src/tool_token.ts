import axios from 'axios';
import connection from './config/db';
import { QueryResult } from "pg";

/**
 * Refreshes an access token using the provided refresh token, client ID, and client secret.
 *
 * @param {string} refreshToken - The refresh token used to obtain a new access token.
 * @param {string} clientId - The client ID of the application.
 * @param {string} clientSecret - The client secret of the application.
 * @param {string} urlToken - The token URL to request a new access token.
 *
 * @returns {Promise<any>} - A promise that resolves to the new access token data.
 *
 *
 */
export const refreshAccessToken = async (refreshToken: string, clientId : string, clientSecret: string, urlToken: string): Promise<any> => {
  const tokenResponse = await axios.post(urlToken, new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      grant_type: 'refresh_token',
      refresh_token: refreshToken
  }).toString(), {
      headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
      }
  });
  console.log('new refresh token :', tokenResponse.data)
  return tokenResponse.data;
}


/**
 * Retrieves an access token using an authorization code, client ID, and client secret.
 *
 * @param {string} code - The authorization code received after user authentication.
 * @param {string} clientId - The client ID of the application.
 * @param {string} clientSecret - The client secret of the application.
 * @param {string} urlToken - The token URL to request an access token.
 *
 * @returns {Promise<any>} - A promise that resolves to the access token data.
 *
 *
 */
export const getAccessToken = async (code: string, clientId : string, clientSecret: string, urlToken: string, redirectUri: string) => {
    const tokenResponse = await axios.post(urlToken, new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        grant_type: 'authorization_code',
        code: code,
        // redirect_uri: 'http://localhost:8081/explore',
        redirect_uri: redirectUri,
    }).toString(), {
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        }
    });
    console.log('token :', tokenResponse.data);
    return tokenResponse.data;
  }

/**
 * Updates the access token and refresh token for a specific account in the `service_access` table.
 *
 * @param {number} accountId - The ID of the account.
 * @param {string} accesToken - The new access token.
 * @param {string} refresh - The new refresh token.
 * @param {number} serviceId - The ID of the service.
 *
 * @returns {Promise<Array<any>>} - A promise that resolves with the result of the UPDATE operation.
 */
export const updateAccessTokenAfterRefresh = (accountId: number, accesToken: string, refresh: string, serviceId: number): Promise<Array<any>> => {
    return new Promise((resolve, reject) => {
      connection.query(
        'UPDATE service_access SET access_token = $1, refresh = $2, lifetime = now() WHERE account_id = $3 AND service_id = $4', [accesToken, refresh, accountId, serviceId],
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
 * Retrieves the access token and related details from the `service_access` table for a specific account and service.
 *
 * @param {number} accountId - The ID of the account
 * @param {number} serviceId - The ID of the service
 *
 * @returns {Promise<any>} - A promise that resolves to the service access details (access token, refresh token, etc.).
 */
export const getServiceAccessAccount = (accountId: number, serviceId: number): Promise<any> => {
    return new Promise((resolve, reject) => {
      connection.query('SELECT * FROM service_access WHERE account_id = $1 AND service_id = $2', [accountId, serviceId],
        (err: Error | null, results: QueryResult) => {
          if (err) {
            return reject(err);
          }
          resolve(results.rows[0]);
        }
      );
    });
  };
