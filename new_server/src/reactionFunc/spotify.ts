import axios from 'axios'
import { refreshAccessToken, getServiceAccessAccount, updateAccessTokenAfterRefresh } from '../tool_token';

async function refreshAccessTokenSpotify(accountId: number, refreshToken: string) {
  const clientId = process.env.SPOTIFY_CLIENT_ID as string;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET as string;
  const token = await refreshAccessToken(refreshToken, clientId, clientSecret, 'https://accounts.spotify.com/api/token')
  await updateAccessTokenAfterRefresh(accountId, token.access_token, token.refresh_token, 9);
}

const getSpotifyToken = async (accountId: number): Promise<string> => {
    let access: any = await getServiceAccessAccount(accountId, 9);
    let token: string = access["access_token"];
    const lifetime: Date = new Date(access["lifetime"]);
    const now: Date = new Date();
    const timeDifference: number = now.getTime() - lifetime.getTime();
    const oneHour: number = 60 * 60 * 1000;

    if (timeDifference > oneHour) {
        console.log('Token has expired');
        await refreshAccessTokenSpotify(accountId, access["refresh"]);
        access = await getServiceAccessAccount(accountId, 9);
        token = access["access_token"];
    }
    return token;
};


/**
 * Function to pause a song in Spotify
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (unused for this function)
 *
 * @returns {Promise<void>}
 */
export const pauseSpotify = async (accountId: number, reaction_param: any): Promise<void> => {
  try {
    const token: string = await getSpotifyToken(accountId)
    const response: any = await axios.put(`https://api.spotify.com/v1/me/player/pause`, {},
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization' : `Bearer ${token}`,
        }
    });
    // console.log("spotify", response);
  } catch (error: any) {
    console.error(error);
  }
}

/**
 * Function to skip to the next song in Spotify
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (unused for this function)
 *
 * @returns {Promise<void>}
 */
export const skipNextSpotify = async (accountId: number, reaction_param: any): Promise<void> => {
  try {
    const token: string = await getSpotifyToken(accountId)
    const response: any = await axios.post('https://api.spotify.com/v1/me/player/next', {},
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );
    // console.log("spotify", response);
  } catch (error: any) {
    console.error(error);
  }
}

/**
 * Function to skip to the previous song in Spotify
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (unused for this function)
 *
 * @returns {Promise<void>}
 */
export const skipPreviousSpotify = async (accountId: number, reaction_param: any): Promise<void> => {
  try {
    const token: string = await getSpotifyToken(accountId)
    const response: any = await axios.post(`https://api.spotify.com/v1/me/player/previous`, {},
      {
        headers: {
          'Authorization' : `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
    });
    // console.log("spotify", response);
  } catch (error: any) {
    console.error(error);
  }
}

/**
 * Function to set into repeat mode the current album in Spotify
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (unused for this function)
 *
 * @returns {Promise<void>}
 */
export const setRepeatAlbumSpotify = async (accountId: number, reaction_param: any): Promise<void> => {
  try {
    const token: string = await getSpotifyToken(accountId)
    const response: any = await axios.put('https://api.spotify.com/v1/me/player/repeat?state=context', {},
      {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      }
    );
    // console.log("spotify", response);
  } catch (error: any) {
    console.error(error);
  }
}


/**
 * Function to change the volume in Spotify
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (include the volume percentage in this function)
 *
 * @returns {Promise<void>}
 */
export const changeVolumeSpotify = async (accountId: number, reaction_param: any): Promise<void> => {
  try {
    const percent: string = reaction_param.volume
    const token: string = await getSpotifyToken(accountId)
    const response: any = await axios.put(`https://api.spotify.com/v1/me/player/volume?volume_percent=${percent}`, {},
      {
        headers: {
          'Authorization' : `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
    });
    // console.log("spotify", response);
  } catch (error: any) {
    console.error(error);
  }
}

/**
 * Function to set into shuffle mode in Spotify
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (unused for this function)
 *
 * @returns {Promise<void>}
 */
export const toggleShuffleSpotify = async (accountId: number, reaction_param: any): Promise<void> => {
  try {
    const token: string = await getSpotifyToken(accountId)
    const response: any = await axios.put(`https://api.spotify.com/v1/me/player/shuffle?state=true`, {},
      {
        headers: {
          'Authorization' : `Bearer ${token}`,
          'Content-Type': 'application/json',
        }
    });
    // console.log("spotify", response);
  } catch (error: any) {
    console.error(error);
  }
}

/**
 * Function to play a specified song in Spotify
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (include the song you want to play in this function)
 *
 * @returns {Promise<void>}
 */
export const playSpotify = async (accountId: number, reaction_param: any): Promise<void> => {
  try {
    const title: string = reaction_param.song;
    const token: string = await getSpotifyToken(accountId);
    const song: any = await axios.get(`https://api.spotify.com/v1/search?q=track%3A${title}&type=track&limit=1`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    const data: any = song.data;
    if (data.tracks.items.length === 0) {
      throw new Error("No tracks found");
    }
    const uri: string = data.tracks.items[0].uri;
    const response: any = await axios.put(
      'https://api.spotify.com/v1/me/player/play',
      {
        uris: [uri],
        position_ms: 0
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        }
      }
    );
    console.log("Spotify response", response.data);
} catch (error: any) {
  console.error("Error playing Spotify track:", error.message);
}
}
