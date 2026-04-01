
type Oauth2 = {
    clientId: string,
    clientSecret: string,
    urlToken: string,
    urlInfoUser: string,
    serviceId: number,
};

const discord: Oauth2 = {
    clientId: process.env.DISCORD_CLIENT_ID as string,
    clientSecret: process.env.DISCORD_CLIENT_SECRET as string,
    urlToken: 'https://discord.com/api/oauth2/token',
    urlInfoUser: `https://discord.com/api/v10/users/@me`,
    serviceId: 8,
}

const spotify: Oauth2 = {
    clientId: process.env.SPOTIFY_CLIENT_ID as string,
    clientSecret: process.env.SPOTIFY_CLIENT_SECRET as string,
    urlToken: 'https://accounts.spotify.com/api/token',
    urlInfoUser: `https://api.spotify.com/v1/me`,
    serviceId: 9,
}

const microsoft: Oauth2 = {
    clientId: process.env.MICROSOFT_CLIENT_ID as string,
    clientSecret: process.env.MICROSOFT_CLIENT_SECRET as string,
    urlToken: `https://login.microsoftonline.com/${process.env.MICROSOFT_TENANT_ID}/oauth2/v2.0/token`,
    urlInfoUser: `https://graph.microsoft.com/v1.0/me`,
    serviceId: 10,
}

export const servicesOauth2: { [key: string]: Oauth2 } = {
    "discord": discord,
    "spotify": spotify,
    "microsoft": microsoft
};