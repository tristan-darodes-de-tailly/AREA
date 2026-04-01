import axios from 'axios';
import cron from 'node-cron';
import connection from '../config/db';
import { QueryResult } from "pg";

const getExchangeEUR = async (source_money: string): Promise<any> => {
  try {
      const response = await axios.get(`https://v6.exchangerate-api.com/v6/e07082630596639808ade3a2/latest/${source_money}`, {
        headers: {
          Authorization: process.env.EXCHANGERATE_API_KEY
        }
      });
      return response.data;
  } catch (error) {
      throw new Error('Error fetching weather data');
  }
};

const checkExchangeDataExist = async (source_money: string): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    connection.query('SELECT id from exchange_rate WHERE source_money = $1', [source_money],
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

const insertExchangeDataToDb = async (source_money: string, exchangeData: any): Promise<Array<any>> => {
  return new Promise((resolve, reject) => {
    connection.query('INSERT INTO exchange_rate (source_money, conv_rate_usd, conv_rate_eur) VALUES ($1, $2, $3)',
    [source_money, exchangeData.conversion_rates["USD"], exchangeData.conversion_rates["EUR"]],
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        resolve(results.rows);
      }
    );
  });
};

const updateExchangeDataToDb = async (source_money: string, exchangeData: any): Promise<Array<any>> => {
  return new Promise((resolve, reject) => {
    connection.query('UPDATE exchange_rate SET conv_rate_usd = $1, conv_rate_eur = $2 WHERE source_money = $3',
    [exchangeData.conversion_rates["USD"], exchangeData.conversion_rates["EUR"], source_money],
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        resolve(results.rows);
      }
    );
  });
};

const getExchangeRate = async (): Promise<void> => {
  const moneys: string[] = ["EUR", "USD"];

  try {
    for (const money of moneys) {
      const weatherData = await getExchangeEUR(money);
      const check: boolean = await checkExchangeDataExist(money);
      if (check === false) {
        insertExchangeDataToDb(money, weatherData);
      } else {
        updateExchangeDataToDb(money, weatherData);
      }
    }
  } catch (error: any) {
    console.error(`Error insert exchange rate data`, error.message);
  }

}


/**
 * Update exchange rate information of EUR
 *
 */
export const exchangeRate = (): void => {
  getExchangeRate();
  cron.schedule('* * 1 * *', () => {
      console.log('import exchange rate data');
      getExchangeRate();
    });
}


const getExchangeRateEUR = async (source_money: string): Promise<any> => {
  return new Promise((resolve, reject) => {
    connection.query('SELECT * from exchange_rate WHERE source_money = $1', [source_money],
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        return results.rows;
      }
    );
  });
};

/**
 * Check if EUR is higher that USD
 *
 * @param {number} accountId - The ID of the account to perform the check for.
 * @param {any} action_param - Additional parameters for an action (unused forthis function)
 *
 * @returns {Promise<boolean>} - A promise that resolves to `true` if the EUR is greater than USD.
 *
 *
 */
export const checkEURHigherThanUSD = async (accountId: number, action_param: any): Promise<boolean> => {
  console.log(`checkEURHigherThanUSD for accountId ${accountId}`);
  const conversionChangeVal: any = await getExchangeRateEUR("EUR");
  if (conversionChangeVal.conv_rate_usd > 1) {
    return true;
  } else {
    return false;
  }
}
