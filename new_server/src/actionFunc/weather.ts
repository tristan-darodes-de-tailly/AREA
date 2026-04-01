import axios from 'axios';
import cron from 'node-cron';
import connection from '../config/db';
import { QueryResult } from "pg";

const getWeather = async (city: string): Promise<any> => {
  try {
      const response = await axios.get(`http://api.weatherapi.com/v1/current.json?key=${process.env.WEATHER_API_KEY}&q=${city}`);
      return response.data;
  } catch (error) {
      throw new Error('Error fetching weather data');
  }
};

const checkWeatherDataExist = async (city: string): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    connection.query('SELECT id from meteo WHERE city = $1', [city],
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

const insertWeatherDataToDb = async (city: string, weatherData: any): Promise<Array<any>> => {
  return new Promise((resolve, reject) => {
    connection.query('INSERT INTO meteo (city, temp_c, feelslike_c, is_day, wind_kph, wind_dir, humidity, cloud, uv) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)',
    [city, weatherData.current.temp_c, weatherData.current.feelslike_c,
    weatherData.current.is_day, weatherData.current.wind_kph, weatherData.current.wind_dir,
    weatherData.current.humidity, weatherData.current.cloud, weatherData.current.uv],
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        resolve(results.rows);
      }
    );
  });
};

const updateWeatherDataToDb = async (city: string, weatherData: any): Promise<Array<any>> => {
  return new Promise((resolve, reject) => {
    connection.query('UPDATE meteo SET temp_c = $1, feelslike_c = $2, is_day = $3, wind_kph = $4, wind_dir = $5, humidity = $6, cloud = $7, uv = $8 WHERE city = $9',
    [weatherData.current.temp_c, weatherData.current.feelslike_c,
    weatherData.current.is_day, weatherData.current.wind_kph, weatherData.current.wind_dir,
    weatherData.current.humidity, weatherData.current.cloud, weatherData.current.uv, city],
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        resolve(results.rows);
      }
    );
  });
};

const getWeatherData = async (): Promise<void> => {
  const cities: string[] = ["Paris", "London", "Berlin", "Rome", "Madrid",
  "Amsterdam", "Vienna", "Prague", "Lisbon", "Brussels"];

  try {
    for (const city of cities) {
      const weatherData = await getWeather(city);
      const check: boolean = await checkWeatherDataExist(city);
      if (check === false) {
        insertWeatherDataToDb(city, weatherData);
      } else {
        updateWeatherDataToDb(city, weatherData);
      }

    }
  } catch (error: any) {
      console.error(`Error insert weather data`, error.message);
    }

}


/**
 * Update weather information of Paris.
 *
 */
export const jobWeather = (): void => {
  getWeatherData();
  cron.schedule('0 * * * *', () => {
      console.log('import weather data');
      getWeatherData();
    });
}

const getIsDay = async (city: string): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    connection.query('SELECT is_day from meteo WHERE city = $1', [city],
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        resolve(results.rows[0]["is_day"]);
      }
    );
  });
};

/**
 * Checks if it is currently daytime in Paris.
 *
 * @param {number} accountId - The ID of the account.
 * @param {any} action_param - Additional parameters for an action (unused for this function)
 *
 * @returns {Promise<boolean>} - A promise that resolves to `true` if it is daytime.
 *
 */
export const checkIsDay = async (accountId: number, action_param: any): Promise<boolean> => {
  console.log(`checkIsDay for accountId ${accountId}`);
  const isDay: boolean = await getIsDay("Paris");
  if (isDay == true) {
    return true;
  } else {
    return false;
  }
}

const getIsTempSup = async (city: string, temp_c: number): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    connection.query('SELECT id from meteo WHERE city = $1 AND temp_c >= $2', [city, temp_c],
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        if (results.rowCount == 0) {
          resolve(false)
        } else {
          resolve(true)
        }
      }
    );
  });
};

/**
 * Checks if the temperature in Paris is greater than or equal to the specified value.
 *
 * @param {number} accountId - The ID of the account to perform the check for.
 * @param {any} action_param - Additional parameters for an action (including the temperature to check in this function)
 *
 * @returns {Promise<boolean>} - A promise that resolves to `true` if the temperature is greater than or equal to the specified value.
 *
 *
 */
export const checkHotTemp = async (accountId: number, action_param: any): Promise<boolean> => {
  console.log(`checkTempSup for accountId ${accountId}`);
  const temp_c: number = action_param.temp_c;

  console.log(`temp_c : ${temp_c}`);
  const isHotTemp: boolean = await getIsTempSup("Paris", temp_c);
  if (isHotTemp == true) {
    return true;
  } else {
    return false;
  }
}

const getIsTempLow = async (city: string, temp_c: number): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    connection.query('SELECT id from meteo WHERE city = $1 AND temp_c <= $2', [city, temp_c],
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        if (results.rowCount == 0) {
          resolve(false)
        } else {
          resolve(true)
        }
      }
    );
  });
};

/**
 * Checks if the temperature in Paris is lower than or equal to the specified value.
 *
 * @param {number} accountId - The ID of the account to perform the check for.
 * @param {any} action_param - Additional parameters for an action (including the temperature to check in this function)
 *
 * @returns {Promise<boolean>} - A promise that resolves to `true` if the temperature is lower than or equal to the specified value.
 *
 *
 */
export const checkColdTemp = async (accountId: number, action_param: any): Promise<boolean> => {
  console.log(`checkColdTemp for accountId ${accountId}`);
  const temp_c: number = action_param.temp_c;

  console.log(`temp_c : ${temp_c}`);
  const isColdTemp: boolean = await getIsTempLow("Paris", temp_c);
  if (isColdTemp == true) {
    return true;
  } else {
    return false;
  }
}

const checkWindSpeed = async (city: string, wind_kph: number): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    connection.query('SELECT id from meteo WHERE city = $1 AND wind_kph >= $2', [city, wind_kph],
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        if (results.rowCount == 0) {
          resolve(false)
        } else {
          resolve(true)
        }
      }
    );
  });
};

/**
 * Checks if there is a tempest in Paris.
 *
 * @param {number} accountId - The ID of the account.
 * @param {any} action_param - Additional parameters for an action (unused for this function)
 *
 * @returns {Promise<boolean>} - A promise that resolves to `true` if it is daytime.
 *
 */
export const checkTempest = async (accountId: number, action_param: any): Promise<boolean> => {
  console.log(`checkTempest for accountId ${accountId}`);
  const isTempest: boolean = await checkWindSpeed("Paris", 89);
  if (isTempest == true) {
    return true;
  } else {
    return false;
  }
}

/**
 * Checks if the wind speed in Paris is greater than or equal to the specified value.
 *
 * @param {number} accountId - The ID of the account to perform the check for.
 * @param {any} action_param - Additional parameters for an action (including the wind speed to check in this function)
 *
 * @returns {Promise<boolean>} - A promise that resolves to `true` if the wind speed is greater than or equal to the specified value.
 *
 *
 */
export const checkSWindFasterThat = async (accountId: number, action_param: any): Promise<boolean> => {
  console.log(`checkSWindFasterThat for accountId ${accountId}`);
  const wind_kph: number = action_param.wind_kph;

  console.log(`wind_kph : ${wind_kph}`);
  const isStrongWind: boolean = await checkWindSpeed("Paris", wind_kph);
  if (isStrongWind == true) {
    return true;
  } else {
    return false;
  }
}

const getIsGreySky = async (city: string): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    connection.query('SELECT id from meteo WHERE city = $1 AND cloud > 74', [city],
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        if (results.rowCount == 0) {
          resolve(false)
        } else {
          resolve(true)
        }
      }
    );
  });
};

/**
 * Checks if there is a grey sky in Paris.
 *
 * @param {number} accountId - The ID of the account.
 * @param {any} action_param - Additional parameters for an action (unused for this function)
 *
 * @returns {Promise<boolean>} - A promise that resolves to `true` if it is daytime.
 *
 */
export const checkIsGreySky = async (accountId: number, action_param: any): Promise<boolean> => {
  console.log(`checkIsGreySky for accountId ${accountId}`);
  const isGreySky: boolean = await getIsGreySky("Paris");
  if (isGreySky == true) {
    return true;
  } else {
    return false;
  }
}

const getStrongUV = async (city: string): Promise<boolean> => {
  return new Promise((resolve, reject) => {
    connection.query('SELECT id from meteo WHERE city = $1 AND uv > 5', [city],
      (err: Error | null, results: QueryResult) => {
        if (err) {
          return reject(err);
        }
        if (results.rowCount == 0) {
          resolve(false)
        } else {
          resolve(true)
        }
      }
    );
  });
};

/**
 * Checks if there is too much UV in Paris.
 *
 * @param {number} accountId - The ID of the account.
 * @param {any} action_param - Additional parameters for an action (unused for this function)
 *
 * @returns {Promise<boolean>} - A promise that resolves to `true` if it is daytime.
 *
 */
export const checkStrongUV = async (accountId: number, action_param: any): Promise<boolean> => {
  console.log(`checkStrongUV for accountId ${accountId}`);
  const isStrongUV: boolean = await getStrongUV("Paris");
  if (isStrongUV == true) {
    return true;
  } else {
    return false;
  }
}

