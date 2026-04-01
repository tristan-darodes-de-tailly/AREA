import axios from 'axios';
import { refreshAccessToken, getServiceAccessAccount, updateAccessTokenAfterRefresh } from '../tool_token';

/**
 * Create a directory with the specified title in Google Drive
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (including the title and body of the file in this function)
 *
 * @returns {Promise<void>}
 *
 */
export const addDirectoryInDrive = async (accountId: number, reaction_param: any): Promise<void> => {
  console.log(`addDirectoryInDrive for accountId ${accountId}`);
  try {
    const token: any = await getServiceAccessAccount(accountId, 7);
    console.log(`here ${reaction_param.title}`);
    const response = await axios.post('https://www.googleapis.com/drive/v3/files', {
      name: `${reaction_param.title}`,
      mimeType: 'application/vnd.google-apps.folder',
    }, {
      headers: {
        'Authorization': `Bearer ${token.access_token}`,
        'Content-Type': 'application/json',
      },
    });
    console.log(`create directory ${response}`);
  } catch (error) {
    console.error('Error addDirectoryInDrive:', error);
  }
}

/**
 * Put into the trash a directory with the specified title from Google Drive
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (including the title to delete in this function)
 *
 * @returns {Promise<void>}
 *
 */
export const deleteDirectoryInDrive = async (accountId: number, reaction_param: any): Promise<void> => {
  console.log(`deleteFileInDrive for accountId ${accountId}`);
  try {
    const token: any = await getServiceAccessAccount(accountId, 7);
    const searchResponse = await axios.get(`https://www.googleapis.com/drive/v3/files?q=mimeType='application/vnd.google-apps.folder' and name='${reaction_param.title}'&fields=files(id)`, {
      headers: {
        Authorization: `Bearer ${token.access_token}`,
        'Content-Type': 'application/json',
      },
    });
    const searchResult = searchResponse.data;
    if (searchResult.files && searchResult.files.length > 0) {
      const fileId: string = searchResult.files[0].id;
      await axios.patch(`https://www.googleapis.com/drive/v3/files/${fileId}`, {
        trashed: true
      }, {
        headers: {
          Authorization: `Bearer ${token.access_token}`,
          'Content-Type': 'application/json',
        },
      });
    }
  } catch (error) {
    console.error('Error deleteFileInDrive:', error);
  }
};

/**
 * Put into the trash a file with the specified title from Google Drive
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (including the title to delete in this function)
 *
 * @returns {Promise<void>}
 *
 */
export const deleteFileInDrive = async (accountId: number, reaction_param: any): Promise<void> => {
  console.log(`deleteFileInDrive for accountId ${accountId}`);
  try {
    const token: any = await getServiceAccessAccount(accountId, 7);
    const searchResponse = await axios.get(`https://www.googleapis.com/drive/v3/files?q=name='${reaction_param.title}'&fields=files(id)`, {
      headers: {
        Authorization: `Bearer ${token.access_token}`,
        'Content-Type': 'application/json',
      },
    });
    const searchResult = searchResponse.data;
    if (searchResult.files && searchResult.files.length > 0) {
      const fileId: string = searchResult.files[0].id;
      await axios.patch(`https://www.googleapis.com/drive/v3/files/${fileId}`, {
        trashed: true
      }, {
        headers: {
          Authorization: `Bearer ${token.access_token}`,
          'Content-Type': 'application/json',
        },
      });
    }
  } catch (error) {
    console.error('Error deleteFileInDrive:', error);
  }
};

/**
 * Create a file with the specified title and body in Google Drive
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (including the title and body of the file in this function)
 *
 * @returns {Promise<void>}
 *
 */
export const addFileInDrive = async (accountId: number, reaction_param: any): Promise<void> => {
  console.log(`addFileInDrive for accountId ${accountId}`);
  try {
    const token: any = await getServiceAccessAccount(accountId, 7);
    const fileMetadata = {
      name: `${reaction_param.title}`,
      mimeType: 'text/plain',
    };
    const form = new FormData();
    form.append('metadata', new Blob([JSON.stringify(fileMetadata)], { type: 'application/json' }));
    form.append('file', new Blob([reaction_param.body], { type: 'text/plain' }));
    const response = await axios.post('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', form, {
      headers: {
        'Authorization': `Bearer ${token.access_token}`,
        'Content-Type': 'multipart/related',
      },
    });
  } catch (error) {
    console.error('Error addFileInDrive:', error);
  }
}

// /**
//  * Set to read a specified number of gmail.
//  *
//  * @param {number} accountId - The ID of the account.
//  * @param {any} reaction_param - Additional parameters for an action (include the number of mail to set to read for this function)
//  *
//  * @returns {Promise<boolean>} - A promise that resolves to `true` if there are any unread messages
//  *
//  */
export const setReadGmail = async (accountId: number, reaction_param: any): Promise<void> => {
  console.log(`setReadGmail for accountId ${accountId}`);
    try {
      const token: any = await getServiceAccessAccount(accountId, 7);
      const nbMail : number = reaction_param.nb_mail;
      const result = await axios.get('https://gmail.googleapis.com/gmail/v1/users/me/messages', {
          params: { maxResults: nbMail },
          headers: {
              'Authorization': `Bearer ${token.access_token}`,
              'Content-Type': 'application/json'
          }
      });
      const messages = result.data.messages;
      if (messages && messages.length > 0) {
          for (const message of messages) {
              const messageId = message.id;
              const messageDetailResponse = await axios.post(`https://www.googleapis.com/gmail/v1/users/me/messages/${messageId}/modify`, {
                removeLabelIds: ['UNREAD'],
              }, {
                  headers: {
                      'Authorization': `Bearer ${token.access_token}`,
                      'Content-Type': 'application/json'
                  }
              });
              console.log(messageDetailResponse.data.snippet);
          }
      }
  } catch (error) {
      console.error('Error setReadGmail:', error);
  }
}

// /**
//  * Archive a specified number of gmail.
//  *
//  * @param {number} accountId - The ID of the account.
//  * @param {any} reaction_param - Additional parameters for an action (include the number of mail to archive for this function)
//  *
//  * @returns {Promise<boolean>} - A promise that resolves to `true` if there are any unread messages
//  *
//  */
export const archiveGmail = async (accountId: number, reaction_param: any): Promise<void> => {
  console.log(`archiveGmail for accountId ${accountId}`);
    try {
      const token: any = await getServiceAccessAccount(accountId, 7);
      const nbMail : number = reaction_param.nb_mail;
      const result = await axios.get('https://gmail.googleapis.com/gmail/v1/users/me/messages', {
          params: { maxResults: nbMail,
          },
          headers: {
              'Authorization': `Bearer ${token.access_token}`,
              'Content-Type': 'application/json'
          }
      });
      const messages = result.data.messages;
      if (messages && messages.length > 0) {
          for (const message of messages) {
              const messageId = message.id;
              const messageDetailResponse = await axios.post(`https://www.googleapis.com/gmail/v1/users/me/messages/${messageId}/modify`, {
                removeLabelIds: ['INBOX'],
              }, {
                  headers: {
                      'Authorization': `Bearer ${token.access_token}`,
                      'Content-Type': 'application/json'
                  }
              });
              console.log(messageDetailResponse.data.snippet);
          }
      }
  } catch (error) {
      console.error('Error archiveGmail:', error);
  }
}

// /**
//  * Send a custom gmail message to someone using the google account of the user
//  *
//  * @param {number} accountId - The ID of the account
//  * @param {any} reaction_param - Additional parameters for a reaction (including the recipient, subject and body of the mail in this function)
//  *
//  * @returns {Promise<void>}
//  *
//  */
export const sendGmail = async (accountId: number, reaction_param: any): Promise<void> => {
  console.log(`sendGmail for accountId ${accountId}`);
  try {
    const token: any = await getServiceAccessAccount(accountId, 7);
    const email: string = `To: ${reaction_param.to}\r\n` + `Subject: ${reaction_param.subject}\r\n\r\n` + reaction_param.body;
    let encodedMessage = btoa(email);
    encodedMessage = encodedMessage.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    const response = await axios.post('https://www.googleapis.com/gmail/v1/users/me/messages/send', {
        raw: encodedMessage,
      }, {
        headers: {
          'Authorization': `Bearer ${token.access_token}`,
          'Content-Type': 'application/json',
        },
      }
    );
    console.log('Email sent successfully', response.data);
  } catch (error) {
    console.error('Error sendGmail:', error);
  }
}