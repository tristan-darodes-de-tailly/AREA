import axios from 'axios';
import { refreshAccessToken, getServiceAccessAccount, updateAccessTokenAfterRefresh } from '../tool_token';

// const receiveAchievementList = async (accountId: number, areaId: number, action_param: any): Promise<{ [key: string]: any }> => {
//   const token: string = await getGoogleToken(accountId)
//   auth.setCredentials({ access_token: token });
//   const games: games_v1.Games = google.games({ version: 'v1', auth });
//   const result = await games.achievements.list({
//     playerId: 'me',
//   });
//   const achievements = result.data.items;
//   let achievementList: object[] = [];
//   if (achievements && achievements.length > 0) {
//     achievementList = achievements.map((achievement) => ({
//       id: achievement.id,
//       earnedExperience: achievement.experiencePoints,
//       state: achievement.achievementState,
//       unlockedSteps: achievement.currentSteps || 0,
//     }));
//   }
//   return {
//     totalAchievements: achievements?.length || 0,
//     achievements: achievementList
//   };
// }

// const getYoutubeVideos = async (accountId: number, areaId: number, action_param: any): Promise<object> => {
//   const token: string = await getGoogleToken(accountId);
//   auth.setCredentials({ access_token: token });
//   const youtube: youtube_v3.Youtube = google.youtube({ version: 'v3', auth });
//   const result = await youtube.channels.list({
//     part: ['contentDetails'],
//     mine: true,
//   });
//   const channels = result.data.items;
//   if (!channels || channels.length === 0) {
//     return { totalVideos: 0, videos: [] };
//   }
//   const uploadsPlaylistId = channels[0].contentDetails?.relatedPlaylists?.uploads;
//   if (!uploadsPlaylistId) {
//     return { totalVideos: 0, videos: [] };
//   }
//   const playlistResponse = await youtube.playlistItems.list({
//     part: ['snippet'],
//     playlistId: uploadsPlaylistId,
//     maxResults: 10,
//   });
//   const videos = playlistResponse.data.items;
//   if (!videos || videos.length === 0) {
//     return { totalVideos: 0, videos: [] };
//   }
//   const videoList = videos.map((video) => ({
//     videoId: video.snippet?.resourceId?.videoId,
//     title: video.snippet?.title,
//     description: video.snippet?.description,
//     publishedAt: video.snippet?.publishedAt,
//     thumbnails: video.snippet?.thumbnails?.default?.url,
//   }));
//   return {
//     totalVideos: videos.length,
//     videos: videoList,
//   };
// };

/**
 * Retrieves a list of Gmail messages for an account and checks if any of the messages are unread.
 *
 * @param {number} accountId - The ID of the account.
 * @param {any} action_param - Additional parameters for an action (unused for this function)
 *
 * @returns {Promise<boolean>} - A promise that resolves to `true` if there are any unread messages
 *
 */
export const receiveGmailList = async (accountId: number, action_param: any): Promise<boolean> => {
    try {
      const token: any = await getServiceAccessAccount(accountId, 7);
      const result = await axios.get('https://gmail.googleapis.com/gmail/v1/users/me/messages', {
          params: { maxResults: 10 },
          headers: {
              'Authorization': `Bearer ${token.access_token}`,
              'Content-Type': 'application/json'
          }
      });
      const messages = result.data.messages;
      if (messages && messages.length > 0) {
          for (const message of messages) {
              const messageId = message.id;
              const messageDetailResponse = await axios.get(`https://gmail.googleapis.com/gmail/v1/users/me/messages/${messageId}`, {
                  headers: {
                      'Authorization': `Bearer ${token.access_token}`,
                      'Content-Type': 'application/json'
                  }
              });
              const messageDetail = messageDetailResponse.data;
              const labelIds = messageDetail.labelIds || [];
              const isUnread = labelIds.includes('UNREAD');
              if (isUnread) {
                  return true;
              }
          }
      }
      return false;
  } catch (error) {
      console.error('Error receiveGmailList:', error);
      return false;
  }
}

/**
 * Check if this directory is not found in Google Drive
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (including the title to delete in this function)
 *
 * @returns {Promise<void>}
 *
 */
export const notFoundDirectoryInDrive = async (accountId: number, reaction_param: any): Promise<boolean> => {
    console.log(`notFoundDirectoryInDrive for accountId ${accountId}`);
    try {
        const token: any = await getServiceAccessAccount(accountId, 7);
        const searchResponse = await axios.get(`https://www.googleapis.com/drive/v3/files?q=mimeType='application/vnd.google-apps.folder' and name='${reaction_param.title} and trashed=false'&fields=files(id,name)`, {
            headers: {
                Authorization: `Bearer ${token.access_token}`,
                'Content-Type': 'application/json',
            },
        });
        const searchResult = searchResponse.data;
        for (let i = 0; i < searchResult.files.length; i += 1) {
            if (searchResult.files[i].name == reaction_param.title) {
                return false;
            }
        }
        return true;
    } catch (error) {
        console.error('Error notFoundDirectoryInDrive:', error);
        return false;
    }
};

/**
 * Check if this file is not found in Google Drive
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (including the title to delete in this function)
 *
 * @returns {Promise<void>}
 *
 */
export const notFoundFileInDrive = async (accountId: number, reaction_param: any): Promise<boolean> => {
    console.log(`notFoundFileInDrive for accountId ${accountId}`);
    try {
        const token: any = await getServiceAccessAccount(accountId, 7);
        const searchResponse = await axios.get(`name='${reaction_param.title} and trashed=false'&fields=files(id,name)`, {
            headers: {
                Authorization: `Bearer ${token.access_token}`,
                'Content-Type': 'application/json',
            },
        });
        const searchResult = searchResponse.data;
        for (let i = 0; i < searchResult.files.length; i += 1) {
            if (searchResult.files[i].name == reaction_param.title) {
                return false;
            }
        }
        return true;
    } catch (error) {
        console.error('Error notFoundFileInDrive:', error);
        return false;
    }
};
