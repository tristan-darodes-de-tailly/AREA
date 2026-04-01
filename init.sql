drop database if exists area;

create database area;

\c area;

create table account
(
  id SERIAL,
  email varchar(255) not null,
  username varchar(255) not null,
  firstname varchar(255),
  lastname varchar(255),
  picture varchar(255),
  tel varchar(255),
  pwd text not null,
  primary key (id)
);

create table service
(
  id SERIAL,
  service_name varchar(255) not null,
  service_descr varchar(255) not null,
  service_img varchar(255) not null,
  service_clr varchar(255) not null,
  service_banner varchar(255) not null,
  primary key (id)
);

create table service_access
(
  id SERIAL,
  account_id int not null,
  email varchar(255) not null,
  access_token text not null,
  refresh text,
  service_id int not null,
  lifetime timestamp not null,
  primary key (id),
  foreign key (account_id) references account(id),
  foreign key (service_id) references service(id)
);

create table action
(
  id SERIAL,
  action_name varchar(255) not null,
  action_descr varchar(255) not null,
  service_id int not null,
  cron_interval varchar(255) not null,
  action_param text not null,
  primary key (id),
  foreign key (service_id) references service(id)
);

-- create table action_message
-- (
--   id SERIAL,
--   message varchar(255) not null,
--   primary key (id),
--   foreign key (id) references action(id)
-- );

create table reaction
(
  id SERIAL,
  reaction_name varchar(255) not null,
  reaction_descr varchar(255) not null,
  service_id int not null,
  reaction_param text not null,
  primary key (id),
  foreign key (service_id) references service(id)
);

create table area
(
  id SERIAL,
  account_id int not null,
  action_id int not null,
  reaction_id int not null,
  action_param json not null,
  reaction_param json not null,
  primary key (id),
  foreign key (account_id) references account(id),
  foreign key (action_id) references action(id),
  foreign key (reaction_id) references reaction(id)
);

create table meteo
(
  id SERIAL,
  city varchar(255) not null,
  temp_c float not null,
  feelslike_c float not null,
  is_day boolean not null,
  wind_kph float not null,
  wind_dir varchar(255) not null,
  humidity int not null,
  cloud int not null,
  uv float not null,
  primary key (id)
);

create table exchange_rate
(
  id SERIAL,
  source_money varchar(255) not null,
  conv_rate_usd float not null,
  conv_rate_eur float not null,
  primary key (id)
);

-- create table timer
-- (
--   id SERIAL,
--   year int not null,
--   month int not null,
--   day int not null,
--   hour int not null,
--   minute int not null,
--   seconds int not null,
--   area_id int not null,
--   primary key (id),
--   foreign key (area_id) references area(id)
-- );

INSERT INTO service (service_name, service_descr, service_img, service_clr, service_banner) VALUES
('Email', 'Receive Email notification', 'https://i.ibb.co/W27zJJP/mail-service.png', '#4718a4', '/Email_banner.png'),
('Weather', 'Real-time weather information of Paris', 'https://i.ibb.co/PsHqCX4/weather-service.png', '#38b6ff', '/Weather_banner.png'),
('Date and Time', 'Access current date and time details', 'https://i.ibb.co/cYVMJVL/time-service.png', '#ff914d', '/Date_banner.png'),
('Joke', 'Receive Joke notification', 'https://i.ibb.co/wCY09W8/jokes-service.png', '#5ce1e6', '/Joke_banner.png'),
('Exchange Rate', 'Exchange rate USD-EUR', 'https://i.ibb.co/tHdG0jz/exchange-service.png', '#ff5757', '/Exchange_banner.png'),
('Whatsapp', 'Receive Whatsapp notification', 'https://i.ibb.co/BBKXT02/whatsapp-service.png', '#7ed957', '/Whatsapp_banner.png'),
('Google', 'Perform various tasks with Google services like Gmail, Drive ...', 'https://i.ibb.co/rtWZ3KL/google-service.png', '#004aad', '/Google_banner.png'),
('Discord', 'Execute actions within Discord', 'https://i.ibb.co/GPD3sgm/discord-service.png', '#5e17eb', '/Discord_banner.png'),
('Spotify', 'Control Spotify features like playing music and managing playlists', 'https://i.ibb.co/ZKS7Xfg/spotify-service.png', '#1dd65f', '/Spotify_banner.png'),
('Microsoft', 'Perform various tasks with Microsoft services like Outlook, OneDrive ...', 'https://i.ibb.co/WGkPXn4/microsoft-service.png', '#a6a6a6', '/Microsoft_banner.png');

INSERT INTO action (action_name, action_descr, service_id, cron_interval, action_param)
VALUES
('Every hour at', 'Trigger action every hour at a specified minute', 3, '* * * *', 'min:int:the minute the user wants to trigger'),
('Every Day at', 'Trigger action every day at a specified hour and minute', 3, '* * *', 'min:int:the minute the user wants to trigger;hour:int:the hour the user wants to trigger'),
('Every Month at', 'Trigger action every month on a specific day, hour, and minute', 3, '* *', 'min:int:the minute the user wants to trigger;hour:int:the hour the user wants to trigger;day:int:the day the user wants to trigger'),
('Every Year at', 'Trigger action every year on a specific month, day, hour, and minute', 3, '*', 'min:int:the minute the user wants to trigger;hour:int:the hour the user wants to trigger;day:int:the day the user wants to trigger;month:int:the month the user wants to trigger'),
('Daytime', 'Check if it is daytime', 2, '* */2 * * *', ''),
('When it s Hotter than', 'Check if the temperature is above a specified value', 2, '10 * * * *', 'temp_c:int:the temperature the user wants to check'),
('When it s Colder than', 'Check if the temperature is below a specified value', 2, '10 * * * *', 'temp_c:int:the temperature the user wants to check'),
('When there s a Storm', 'Check if there is a storm', 2, '10 * * * *', ''),
('When the Wind is faster than', 'Check if the wind speed exceeds a specified value', 2, '10 * * * *', 'wind_kph:int:the wind speed the user wants to check'),
('When the sky is grey', 'Check if the sky is grey', 2, '10 * * * *', ''),
('When There s Too Much UV', 'Check if UV radiation levels are too high', 2, '10 * * * *', ''),
('When I Receive a Gmail', 'Trigger action when a Gmail message is received', 7, '*/20 * * * *', ''),
('When EUR is higher than USD', 'Check if EUR is higher that USD', 5, '* 1 1 * *', ''),
('When a directory was deleted', 'Trigger action when a directory is not found in Google Drive', 7, '*/2 * * * *', 'title:str:enter the directory name'),
('When a file was deleted', 'Trigger action when a file is not found in Google Drive', 7, '*/2 * * * *', 'title:str:enter the file title');

-- INSERT INTO action_message (message) VALUES ('The sun is up!'),
-- ('Today is really hot!'),
-- ('It s been 15min!'),
-- ('It s been 30min!'),
-- ('It s been 45min!'),
-- ('It s been a Day!'),
-- ('It s been a Month!'),
-- ('It s been a Year!'),
-- ('Today is really cold!'),
-- ('Today there is a big storm'),
-- ('Today is breezy'),
-- ('Today the sky is grey'),
-- ('Today there is a lot of ultraviolet radiation');

INSERT INTO reaction (reaction_name, reaction_descr, service_id, reaction_param) VALUES
('Receive Email', 'Receive a notification by Email', 1, 'subject:str:enter the email subject;body:str:enter the email body'),
('Receive Whatsapp', 'Receive a notification by Whatsapp', 6, ''),
('Read Gmail messages', 'Read a specified number of Gmail messages', 7, 'nb_mail:int:enter the number of emails you want to read'),
('Add file to drive', 'Add a file to the drive', 7, 'title:str:enter the file title;body:str:enter the file body'),
('Delete file from drive', 'Delete a file from the drive', 7, 'title:str:enter the file title'),
('Archive Gmail messages', 'Archive a specified number of Gmail messages', 7, 'nb_mail:int:enter the number of emails you want to archive'),
('Send Gmail', 'Send Gmail to someone', 7, 'to:str:enter the recipient s email;subject:str:enter the email subject;body:str:enter the email body'),
('Send message inside all channel', 'Send message inside all channel of a specified server', 8, 'server_name:str:enter the server name;message:str:enter the message'),
('Send message inside one channel', 'Send message inside a specified channel of a specified server', 8, 'server_name:str:enter the server name;channel_name:str:enter the channel name;message:str:enter the message'),
('Create channel', 'Create a specified channel of a specified server', 8, 'server_name:str:enter the server name;channel_name:str:enter the channel name'),
('Delete channel', 'Delete a specified channel of a specified server', 8, 'server_name:str:enter the server name;channel_name:str:enter the channel name'),
('Create thread', 'Create a specified thread in a specified channel of a specified server', 8, 'server_name:str:enter the server name;channel_name:str:enter the channel name;thread_name:str:enter the thread name'),
('Pause Spotify Song', 'Pause the music playing on spotify', 9, ''),
('Play Spotify Song', 'Play a music on spotify', 9, 'song:str:Enter a song name'),
('Skip to Next Song', 'Go to Next music on Spotify', 9, ''),
('Skip to Previous Song', 'Got to Previous music on Spotify', 9, ''),
('Set Album on Repeat', 'Set album on repeat on Spotify', 9, ''),
('Change Song Volume', 'Adjust music volume on Spotify', 9, 'volume:int:enter the percentage of volume'),
('Set Shuffle On', 'Set music on Shuffle mode on Spotify', 9, ''),
('Receive Joke', 'Receive a Joke by Email', 4, ''),
('Add directory to drive', 'Add a directory to the drive', 7, 'title:str:enter the directory name'),
('Delete directory from drive', 'Delete a directory from the drive', 7, 'title:str:enter the directory name'),
('Add directory to Onedrive', 'Add a directory to the Onedrive', 10, 'title:str:enter the directory title'),
('Delete directory to Onedrive', 'Delete a directory to the Onedrive', 10, 'title:str:enter the directory title'),
('Add file to Onedrive', 'Add a file to the Onedrive', 10, 'title:str:enter the file title;content:str:enter the file content'),
('Delete file on Onedrive', 'Delete a file on the Onedrive', 10, 'title:str:enter the file title'),
('Rename file on Onedrive', 'Rename a file on the Onedrive', 10, 'title:str:enter the file title;rename:str:enter the new name of the file'),
('Copy file to Onedrive', 'Copy a file to the Onedrive', 10, 'title:str:enter the file title;folder:str:name of the destination folder'),
('Change Permission file on Onedrive', 'Change Permission to a file on the Onedrive', 10, 'title:str:enter the file title;role:str:enter the right given for this file'),
('Restore file on Onedrive', 'Restore a file on the Onedrive', 10, 'title:str:enter the file title');
