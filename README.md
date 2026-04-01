<p align="center">
    <img src="./client_web/public/Area_banner.png" alt="AREA Project Logo">
</p>

# 👨🏻‍💻 Project

AREA is a third-year Application Development module project in which we need to create software in the form of a server common to both a web and mobile application, reproducing the features of IFTT, Netvibes or Zapier.

1. The mobile code is located in the directory `./mobile_web/`
2. The desktop/web code is located in the directory `./client_web/`
3. The server code is located in the directory `./new_server/`

## Languages Used:

This project was developped using the following languages:
- Server → NodeTs Express.
- Web application → ReactTs.
- Mobile application → Dart Flutter.
- Database → PostgresSQL.

# Setup

## How to launch the project?

1. Clone the project: `git clone git@github.com:EpitechPromo2027/B-DEV-500-PAR-5-1-area-ryan.hercule.git`

2. Create a .env file at the root of your project with the following structure:

```
  PG_HOST=your_postgres_host
  PG_USER=your_postgres_user
  PG_PASSWORD=your_postgres_password
  PG_DATABASE=your_postgres_database_name
```

 Create a .env file in the directory `./new_server` of your project with the following structure:

```
  PG_HOST=your_postgres_host
  PG_USER=your_postgres_user
  PG_PASSWORD=your_postgres_password
  PG_DATABASE=your_postgres_database_name
  PG_PORT=5432
  PORT=8080
  API_KEY_VALUE=your_api_key (Create an API key to secure your API endpoints)
  JWT_SECRET=your_jwt_secret (Secret key for generating JWT tokens)
  GMAIL_USER=your_email@gmail.com
  GMAIL_PASS=your_gmail_app_password
  WEATHER_API_KEY=your_weather_api_key (API key from https://www.weatherapi.com/)
  EXCHANGERATE_API_KEY=your_exchangerate_api key (API key from https://app.exchangerate-api.com)
  WHATS_APP_API_KEY=your_whatsapp_api_key
  PHONE_NUMBER_ID=your_phone_number_id
  GOOGLE_CLIENT_ID=your_google_client_id
  GOOGLE_CLIENT_SECRET=your_google_client_secret
  DISCORD_CLIENT_SECRET=your_discord_client_secret
  DISCORD_CLIENT_ID=your_discord_client_id
  SPOTIFY_CLIENT_SECRET=your_spotify_client_secret
  SPOTIFY_CLIENT_ID=your_spotify_client_id
  MICROSOFT_CLIENT_SECRET=your_microsoft_client_secret
  MICROSOFT_CLIENT_ID=your_microsoft_client_id
  MICROSOFT_TENANT_ID=your_microsoft_tenant_id
  DISCORD_BOT_TOKEN=your_discord_bot_token
```

Create a .env file in the directory `./client_web` of your project with the following structure:

```
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id
REACT_APP_API_KEY_VALUE=your_api_key
REACT_APP_DISCORD_CLIENT_ID=your_discord_client_id
REACT_APP_DISCORD_CLIENT_SECRET=your_discord_client_secret
REACT_APP_SPOTIFY_CLIENT_ID=your_spotify_client_id
REACT_APP_SPOTIFY_CLIENT_SECRET=your_spotify_client_secret
REACT_APP_MICROSOFT_CLIENT_ID=your_microsoft_client_id
```

Create a .env file in the directory `./mobile_web` of your project with the following structure:

```
PORT=8080
API_KEY=your_api_key
DISCORD_CLIENT_ID=your_discord_client_id
GOOGLE_CLIENT_ID=your_google_client_id
SPOTIFY_CLIENT_ID=your_spotify_client_id
MICROSOFT_CLIENT_ID=your_microsoft_client_id
```

3. Generate the file 'mykey.jks' and put it at `./mobile_web/android/app/src`

4. Then running the following commands at the root to setup the database.

```bash
docker-compose up --build postgres
```

5. Once the database has finished building, run this command at the root.

```bash
docker-compose down
```

6. Now that everything is set up, start the project by running at the root.

```bash
docker-compose up --build
```

7. Now to access the projet use this url: `http://localhost:8081/`

## Urls:

**Frontend:** `http://localhost:8081`

**Backend server/API:** `http://localhost:8080`

# Documentation

## API Endpoint

You will find documentation about the endpoints of the API at `http://localhost:8080/api-doc/`

## Services' Informations

You will find informations about the service provided by our project at `http://localhost:8080/about.json`

## Documentation of the server's code

Navigate to the `./new_server/` directory and run the following command:
```bash
npm run doc
```

After running the command, open the doc directory that was created, and then access the `index.html` file to review the usage details for each exported function/variable.

## Database Structure

### Tables

#### `account`
Stores information about user accounts.

| Column      | Type           | Description                     |
|-------------|----------------|---------------------------------|
| id          | SERIAL         | Unique identifier for the account |
| email       | varchar(255)   | User's email address             |
| username    | varchar(255)   | User's chosen username           |
| firstname   | varchar(255)   | User's first name                |
| lastname    | varchar(255)   | User's last name                 |
| picture     | varchar(255)   | Link to the user's profile picture |
| pwd         | text           | Hashed user password             |

#### `service`
Defines the available services in the application.

| Column         | Type           | Description                         |
|----------------|----------------|-------------------------------------|
| id             | SERIAL         | Unique identifier for the service   |
| service_name   | varchar(255)   | Name of the service                 |
| service_descr  | varchar(255)   | Description of the service          |
| service_img    | varchar(255)   | URL of the service's image icon     |
| service_clr    | varchar(255)   | Color code for the service interface|
| service_banner | varchar(255)   | URL for the service banner image    |

#### `service_access`
Manages the access tokens for each user to the services.

| Column       | Type           | Description                     |
|--------------|----------------|---------------------------------|
| id           | SERIAL         | Unique identifier for the access |
| account_id   | int            | Foreign key to the `account` table |
| email        | varchar(255)   | Email used to access the service |
| access_token | text           | Access token for the service     |
| refresh      | text           | Refresh token for the service    |
| service_id   | int            | Foreign key to the `service` table |
| lifetime     | timestamp      | Expiration date of the access token |

#### `action`
Stores the actions that users can trigger within services.

| Column        | Type           | Description                     |
|---------------|----------------|---------------------------------|
| id            | SERIAL         | Unique identifier for the action |
| action_name   | varchar(255)   | Name of the action               |
| action_descr  | varchar(255)   | Description of the action        |
| service_id    | int            | Foreign key to the `service` table |
| cron_interval | varchar(255)   | Cron job interval for the action |
| action_param  | text           | Parameters required for the action|

#### `reaction`
Stores the reactions triggered by actions.

| Column           | Type           | Description                     |
|------------------|----------------|---------------------------------|
| id               | SERIAL         | Unique identifier for the reaction |
| reaction_name    | varchar(255)   | Name of the reaction              |
| reaction_descr   | varchar(255)   | Description of the reaction       |
| service_id       | int            | Foreign key to the `service` table |
| reaction_param   | text           | Parameters required for the reaction|

#### `area`
Associates actions and reactions for a user.

| Column          | Type           | Description                     |
|-----------------|----------------|---------------------------------|
| id              | SERIAL         | Unique identifier for the area  |
| account_id      | int            | Foreign key to the `account` table |
| action_id       | int            | Foreign key to the `action` table |
| reaction_id     | int            | Foreign key to the `reaction` table |
| action_param    | json           | Parameters for the action       |
| reaction_param  | json           | Parameters for the reaction     |

#### `meteo`
Stores weather data used by the weather services.

| Column         | Type           | Description                     |
|----------------|----------------|---------------------------------|
| id             | SERIAL         | Unique identifier for the weather record |
| city           | varchar(255)   | Name of the city                |
| temp_c         | float          | Temperature in Celsius          |
| feelslike_c    | float          | Feels-like temperature in Celsius |
| is_day         | boolean        | Boolean indicating if it's daytime |
| wind_kph       | float          | Wind speed in km/h              |
| wind_dir       | varchar(255)   | Wind direction                  |
| humidity       | int            | Humidity percentage             |
| cloud          | int            | Cloud coverage percentage       |
| uv             | int            | UV index                        |

These tables are interconnected using foreign keys, ensuring data integrity across accounts, services, actions, and reactions.

![image](./ressource/Screenshot_2024-10-23_08-14-59.png)

## Example of User Interface for web

![image](./ressource/Screenshot_2024-10-22_18-51-05.png)

## Example of User Interface for mobile

![image](./ressource/user_interface_area_mobile.webp)

# 🫂 Group Members

- Ryan Hercule (ryan.hercule@epitech.eu | [Linkedin](https://www.linkedin.com/in/ryan-hercule/)) - Backend Developer
- Jean-garice Denoncin (jean-garice.denoncin@epitech.eu | [Linkedin](https://www.linkedin.com/in/jean-garice-denoncin/)) - Backend developer
- Tristan Darodes-de-tailly (tristan.darodes-de-tailly@epitech.eu | [Linkedin](https://www.linkedin.com/in/tristan-darodes-de-tailly-677aa0239/)) - Web client developer
- Tristan Leturgie (tristan.leturgie@epitech.eu | [Linkedin](https://www.linkedin.com/in/tristanleturgie/)) - Mobile client developer