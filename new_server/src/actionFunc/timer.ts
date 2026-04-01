import axios from 'axios';
import connection from '../config/db';
import { QueryResult } from "pg";

const getCurrentTime = async (): Promise<{}> => {
  try {
      const response = await axios.get(`https://timeapi.io/api/time/current/zone?timeZone=Europe%2FParis`);
      return response.data;
  } catch (error) {
      throw new Error('Error fetching weather data');
  }
};

/**
 * Checks if the current time matches the specified minute of every hour.
 *
 * @param {number} accountId - The ID of the account
 * @param {any} action_param - Additional parameters for an action (including the minute to check in this function)
 *
 * @returns {Promise<boolean>} - A promise that resolves to `true` if the current minute matches the specified `min`.
 *
 */
export const checkEveryHour = async (accountId: number, action_param: any): Promise<boolean> => {
  console.log(`checEveryHour for accountId ${accountId}`);
  const currentTime: any = await getCurrentTime();
  const min: number = action_param.min;

  console.log(`min : ${min}`);
  if (currentTime.minute === min) {
    // updateTime(currentTime, areaId);
    return true;
  }
  return false;
}

/**
 * Checks if the current time matches the specified hour and minute of everyday.
 *
 * @param {number} accountId - The ID of the account
 * @param {any} action_param - Additional parameters for an action (including the hour and minute to check in this function)
 *
 * @returns {Promise<boolean>} - A promise that resolves to `true` if the current time matches the specified `hour` and `min`.
 *
 */
export const checkEveryday = async (accountId: number, action_param: any): Promise<boolean> => {
  console.log(`checkEveryday for accountId ${accountId}`);
  const currentTime: any = await getCurrentTime();
  const min: number = action_param.min;
  const hour: number = action_param.hour;

  console.log(`min : ${min}`);
  console.log(`hour : ${hour}`);
  if (currentTime.hour === hour && currentTime.minute === min) {
    // updateTime(currentTime, areaId);
    return true;
  }
  return false;
}

/**
 * Checks if the current time matches the specified day, hour and minute of every month.
 *
 * @param {number} accountId - The ID of the account
 * @param {any} action_param - Additional parameters for an action (including the day, hour and minute to check in this function)
 *
 * @returns {Promise<boolean>} - A promise that resolves to `true` if the current time matches the specified  `day`, `hour` and `min`.
 *
 */
export const checkEveryMonth = async (accountId: number, action_param: any): Promise<boolean> => {
  console.log(`checkEveryMonth for accountId ${accountId}`);
  const currentTime: any = await getCurrentTime();
  const min: number = action_param.min;
  const hour: number = action_param.hour;
  const day: number = action_param.day;

  console.log(`min : ${min}`);
  console.log(`hour : ${hour}`);
  console.log(`day : ${day}`);
  if (currentTime.hour === hour && currentTime.minute === min && currentTime.day === day) {
    // updateTime(currentTime, areaId);
    return true;
  }
  return false;
}

/**
 * Checks if the current time matches the specified month, day, hour and minute of every year.
 *
 * @param {number} accountId - The ID of the account
 * @param {any} action_param - Additional parameters for an action (including the month, day, hour and minute to check in this function)
 *
 * @returns {Promise<boolean>} - A promise that resolves to `true` if the current time matches the specified `month`, `day`, `hour` and `min`.
 *
 */
export const checkEveryYear = async (accountId: number, action_param: any): Promise<boolean> => {
  console.log(`checkEveryYear for accountId ${accountId}`);
  const currentTime: any = await getCurrentTime();
  const min: number = action_param.min;
  const hour: number = action_param.hour;
  const day: number = action_param.day;
  const month: number = action_param.month;

  console.log(`min : ${min}`);
  console.log(`hour : ${hour}`);
  console.log(`day : ${day}`);
  console.log(`month : ${month}`);
  if (currentTime.hour === hour && currentTime.minute === min && currentTime.day === day && currentTime.month === month) {
    return true;
  }
  return false;
}

// /**
//  * Function to update `day, month and year` from the `timer` table.
//  *
//  * This function executes a UPDATE query to fetch `day, month and year details` from the `timer` table.
//  * It returns a promise that resolves with an array of timer details.
//  *
//  * @returns {Promise<any>} - A promise that resolves with an array containing all timer details.
//  */
// export const updateTime = (currentTime: any, id: number): Promise<any> => {
//   return new Promise((resolve, reject) => {
//     connection.query('UPDATE timer SET year = $1, month = $2, day = $3, hour = $4, minute = $5, seconds = $6 WHERE area_id = $7',
//     [currentTime.year, currentTime.month, currentTime.day, currentTime.hour, currentTime.minute, currentTime.seconds, id],
//       (err: Error | null, results: QueryResult) => {
//         if (err) {
//           return reject(err);
//         }
//         resolve(results.rows);
//       }
//     );
//   });
// };

// /**
//  * Function to retrieve `all timer element` from the `timer` table.
//  *
//  * This function executes a SELECT query to fetch `all timer details` from the `timer` table.
//  * It returns a promise that resolves with an array of action details.
//  *
//  * @returns {Promise<any>} - A promise that resolves with an array containing all timer details.
//  */
// export const getLastTime = (id: number): Promise<any> => {
//   return new Promise((resolve, reject) => {
//     connection.query('SELECT * FROM timer WHERE area_id = $1', [id],
//       (err: Error | null, results: QueryResult) => {
//         if (err) {
//           return reject(err);
//         }
//         resolve(results.rows);
//       }
//     );
//   });
// };