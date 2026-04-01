import { refreshAccessToken, getServiceAccessAccount, updateAccessTokenAfterRefresh } from '../tool_token';
import axios from 'axios';

// async function refreshAccessTokenDiscord(accountId: number, refreshToken: string) {
//   const clientId = process.env.DISCORD_CLIENT_ID as string;
//   const clientSecret = process.env.DISCORD_CLIENT_SECRET as string;
//   const token = await refreshAccessToken(refreshToken, clientId, clientSecret, 'https://discord.com/api/oauth2/token')
//   await updateAccessTokenAfterRefresh(accountId, token.access_token, token.refresh_token, 6);
// }

// const getDiscordToken = async (accountId: number): Promise<string> => {
//     let access: any = await getServiceAccessAccount(accountId, 6);
//     let token: string = access["token"];
//     const lifetime: Date = new Date(access["lifetime"]);
//     const now: Date = new Date();
//     const timeDifference: number = now.getTime() - lifetime.getTime();
//     const oneHour: number = 60 * 60 * 1000;

//     if (timeDifference > oneHour) {
//         console.log('Token has expired');
//         await refreshAccessTokenDiscord(accountId, access["refresh"]);
//         access = await getServiceAccessAccount(accountId, 6);
//         token = access["token"];
//     }
//     return token;
// };

/**
 * Sends a message to all text channels in a specified Discord server.
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (include the server's name and the message in this function)
 *
 * @returns {Promise<void>}
 *
 */
export const sendMsgAllChannelDs = async (accountId: number, reaction_param: any): Promise<void> => {
    console.log(`sendMsgAllChannelDs for accountId ${accountId}`);
    const message: string = reaction_param.message;
    const serverName: string = reaction_param.server_name;
    try {
        const serverResponse = await axios.get('https://discord.com/api/v10/users/@me/guilds', {
            headers: {
                'Authorization': `Bot ${process.env.DISCORD_BOT_TOKEN}`,
            },
        });
        const server = serverResponse.data.find((server: any) => server.name === serverName);
        if (!server) {
            console.error(`server ${serverName} not found`);
            return;
        }
        const channelsResponse = await axios.get(`https://discord.com/api/v10/guilds/${server.id}/channels`, {
            headers: {
                'Authorization': `Bot ${process.env.DISCORD_BOT_TOKEN}`,
            },
        });
        const channels: any = channelsResponse.data;
        for (const channel of channels) {
            if (channel.type === 0) {
                try {
                    await axios.post(`https://discord.com/api/v10/channels/${channel.id}/messages`, {
                        content: message,
                    }, {
                        headers: {
                            'Authorization': `Bot ${process.env.DISCORD_BOT_TOKEN}`,
                        },
                    });
                } catch (error) {
                    console.error(`Error send channel ${channel.name}:`, error);
                }
            }
        }
    } catch (error) {
        console.error('Error sendMsgAllChannelDs:', error);
    }
};

/**
 * Sends a message to one text channels in a specified Discord server.
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (include the server's name and the message in this function)
 *
 * @returns {Promise<void>}
 *
 */
export const sendMsgOneChannelDs = async (accountId: number, reaction_param: any): Promise<void> => {
    console.log(`sendMsgOneChannelDs for accountId ${accountId}`);
    const message: string = reaction_param.message;
    const serverName: string = reaction_param.server_name;
    const channelName: string = reaction_param.channel_name;
    try {
        const serverResponse = await axios.get('https://discord.com/api/v10/users/@me/guilds', {
            headers: {
                'Authorization': `Bot ${process.env.DISCORD_BOT_TOKEN}`,
            },
        });
        const server = serverResponse.data.find((server: any) => server.name === serverName);
        if (!server) {
            console.error(`server ${serverName} not found`);
            return;
        }
        const channelsResponse = await axios.get(`https://discord.com/api/v10/guilds/${server.id}/channels`, {
            headers: {
                'Authorization': `Bot ${process.env.DISCORD_BOT_TOKEN}`,
            },
        });
        const channels: any = channelsResponse.data;
        for (const channel of channels) {
            if (channel.type === 0 && channel.name == channelName) {
                try {
                    await axios.post(`https://discord.com/api/v10/channels/${channel.id}/messages`, {
                        content: message,
                    }, {
                        headers: {
                            'Authorization': `Bot ${process.env.DISCORD_BOT_TOKEN}`,
                        },
                    });
                } catch (error) {
                    console.error(`Error send channel ${channel.name}:`, error);
                }
            }
        }
    } catch (error) {
        console.error('Error sendMsgOneChannelDs:', error);
    }
};

/**
 * Create a text channel in a specified Discord server.
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (include the server's name and the channel's name in this function)
 *
 * @returns {Promise<void>}
 *
 */
export const createChannelDs = async (accountId: number, reaction_param: any): Promise<void> => {
    console.log(`createChannelDs for accountId ${accountId}`);
    const serverName: string = reaction_param.server_name;
    const channelName: string = reaction_param.channel_name;
    try {
        const serverResponse = await axios.get('https://discord.com/api/v10/users/@me/guilds', {
            headers: {
                'Authorization': `Bot ${process.env.DISCORD_BOT_TOKEN}`,
            },
        });
        const server = serverResponse.data.find((server: any) => server.name === serverName);
        if (!server) {
            console.error(`server ${serverName} not found`);
            return;
        }
        await axios.post(`https://discord.com/api/v10/guilds/${server.id}/channels`, {
            name: channelName,
            type: 0,
        }, {
            headers: {
                'Authorization': `Bot ${process.env.DISCORD_BOT_TOKEN}`,
                'Content-Type': 'application/json',
            },
        });
    } catch (error) {
        console.error('Error createChannelDs:', error);
    }
};

/**
 * Delete a text channel in a specified Discord server.
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (include the server's name and the channel's name in this function)
 *
 * @returns {Promise<void>}
 *
 */
export const deleteChannelDs = async (accountId: number, reaction_param: any): Promise<void> => {
    console.log(`deleteChannelDs for accountId ${accountId}`);
    const serverName: string = reaction_param.server_name;
    const channelName: string = reaction_param.channel_name;
    try {
        const serverResponse = await axios.get('https://discord.com/api/v10/users/@me/guilds', {
            headers: {
                'Authorization': `Bot ${process.env.DISCORD_BOT_TOKEN}`,
            },
        });
        const server = serverResponse.data.find((server: any) => server.name === serverName);
        if (!server) {
            console.error(`server ${serverName} not found`);
            return;
        }
        const channelsResponse = await axios.get(`https://discord.com/api/v10/guilds/${server.id}/channels`, {
            headers: {
                'Authorization': `Bot ${process.env.DISCORD_BOT_TOKEN}`,
            },
        });
        const channels: any = channelsResponse.data;
        for (const channel of channels) {
            if (channel.type === 0 && channel.name == channelName) {
                try {
                    await axios.delete(`https://discord.com/api/v10/channels/${channel.id}/`, {
                        headers: {
                            'Authorization': `Bot ${process.env.DISCORD_BOT_TOKEN}`,
                        },
                    });
                } catch (error) {
                    console.error(`Error delete channel ${channel.name}:`, error);
                }
            }
        }
    } catch (error) {
        console.error('Error deleteChannelDs:', error);
    }
};


/**
 * Create a thread in a specified channel in a specified Discord server.
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (include the server's name, channel's name, thread's name and duration of the thread in this function)
 *
 * @returns {Promise<void>}
 *
 */
export const createThreadDs = async (accountId: number, reaction_param: any): Promise<void> => {
    console.log(`createThreadDs for accountId ${accountId}`);
    const serverName: string = reaction_param.server_name;
    const channelName: string = reaction_param.channel_name;
    const threadName: string = reaction_param.thread_name;
    try {
        const serverResponse = await axios.get('https://discord.com/api/v10/users/@me/guilds', {
            headers: {
                'Authorization': `Bot ${process.env.DISCORD_BOT_TOKEN}`,
            },
        });
        const server = serverResponse.data.find((server: any) => server.name === serverName);
        if (!server) {
            console.error(`server ${serverName} not found`);
            return;
        }
        const channelsResponse = await axios.get(`https://discord.com/api/v10/guilds/${server.id}/channels`, {
            headers: {
                'Authorization': `Bot ${process.env.DISCORD_BOT_TOKEN}`,
            },
        });
        const channels: any = channelsResponse.data;
        for (const channel of channels) {
            if (channel.type === 0 && channel.name == channelName) {
                try {
                    await axios.post(`https://discord.com/api/v10/channels/${channel.id}/threads`, {
                        name: threadName,
                        auto_archive_duration: 60,
                        type: 11,
                    }, {
                        headers: {
                            'Authorization': `Bot ${process.env.DISCORD_BOT_TOKEN}`,
                            'Content-Type': 'application/json',
                        },
                    });
                } catch (error) {
                    console.error(`Error create channel ${channel.name}:`, error);
                }
            }
        }
    } catch (error) {
        console.error('Error createThreadDs:', error);
    }
};
