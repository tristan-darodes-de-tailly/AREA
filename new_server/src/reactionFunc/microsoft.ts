import axios from 'axios'
import { refreshAccessToken, getServiceAccessAccount, updateAccessTokenAfterRefresh } from '../tool_token';

async function refreshAccessTokenMicrosoft(accountId: number, refreshToken: string) {
  const clientId = process.env.MICROSOFT_CLIENT_ID as string;
  const clientSecret = process.env.MICROSOFT_CLIENT_SECRET as string;
  const token = await refreshAccessToken(refreshToken, clientId, clientSecret, `https://login.microsoftonline.com/${process.env.MICROSOFT_TENANT_ID}/oauth2/v2.0/token`)
  await updateAccessTokenAfterRefresh(accountId, token.access_token, token.refresh_token, 10);
}

const getMicrosoftToken = async (accountId: number): Promise<string> => {
    let access: any = await getServiceAccessAccount(accountId, 10);
    let token: string = access["access_token"];
    const lifetime: Date = new Date(access["lifetime"]);
    const now: Date = new Date();
    const timeDifference: number = now.getTime() - lifetime.getTime();
    const oneHour: number = 60 * 60 * 1000;

    if (timeDifference > oneHour) {
        console.log('Token has expired');
        await refreshAccessTokenMicrosoft(accountId, access["refresh"]);
        access = await getServiceAccessAccount(accountId, 10);
        token = access["access_token"];
    }
    return token;
};

const getItemIdByTitle = async (accountId: number, title: string): Promise<string | null> => {
  console.log(`getItemIdByTitle for accountId ${accountId}`);
  try {
    const token: any = await getMicrosoftToken(accountId);
    const response = await axios.get(
      `https://graph.microsoft.com/v1.0/me/drive/root/search(q='${title}')`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );

    const item = response.data.value.find((item: any) => item.name === title);
    if (item) {
      return item.id;
    } else {
      return null;
    }
  } catch (error) {
    return null;
  }
};

const getFilePermissionsByTitle = async (accountId: number, itemId: string): Promise<any> => {
  try {
    const token: any = await getMicrosoftToken(accountId);
    const response = await axios.get(
      `https://graph.microsoft.com/v1.0/me/drive/items/${itemId}/permissions`,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );
    return response.data.value;
  } catch (error) {
    console.error('Error retrieving permissions:', error);
    return null;
  }
};

/**
 * Create a directory with the specified title in  OneDrive
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (including the title and body of the file in this function)
 *
 * @returns {Promise<void>}
 *
 */
export const addDirectoryInOneDrive = async (accountId: number, reaction_param: any): Promise<void> => {
  console.log(`addDirectoryInOneDrive for accountId ${accountId}`);
  try {
    const token: any = await getMicrosoftToken(accountId);
    const title: string = reaction_param.title;
    const response = await axios.post(`https://graph.microsoft.com/v1.0/me/drive/root/children`, {
    name: title,
    folder: {},
    }, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error('Error addFileInOneDrive:', error);
  }
}

/**
 * Delete a directory with the specified title in  OneDrive
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (including the title and body of the file in this function)
 *
 * @returns {Promise<void>}
 *
 */
export const deleteDirectoryInOneDrive = async (accountId: number, reaction_param: any): Promise<void> => {
  console.log(`deleteDirectoryInOneDrive for accountId ${accountId}`);
  try {
    const token: any = await getMicrosoftToken(accountId);
    const title: string = reaction_param.title;
    const searchResponse = await axios.get(`https://graph.microsoft.com/v1.0/me/drive/root/search(q='${title}')`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    const items = searchResponse.data.value;
    const folder = items.find((item: any) => item.name === title && item.folder);
    if (folder) {
      await axios.delete(`https://graph.microsoft.com/v1.0/me/drive/items/${folder.id}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      console.log(`Dossier '${title}' supprimé avec succès.`);
    }
  } catch (error) {
    console.error('Erreur lors de la suppression du dossier:', error);
  }
}

/**
 * Delete a file with the specified title in  OneDrive
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (including the title and body of the file in this function)
 *
 * @returns {Promise<void>}
 *
 */
export const createFileInOneDrive = async (accountId: number, reaction_param: any): Promise<void> => {
  console.log(`createFileInOneDrive for accountId ${accountId}`);
  try {
    const token: any = await getMicrosoftToken(accountId);
    const title: string = reaction_param.title;
    const content: string = reaction_param.content;
    const response = await axios.put(
      `https://graph.microsoft.com/v1.0/me/drive/root:/${title}:/content`,
      content,
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'text/plain',
        },
      }
    );
    console.log("File created successfully:", response.data);
  } catch (error) {
    console.error('Error creating file in OneDrive:', error);
  }
};


/**
 * Delete a file with the specified title in  OneDrive
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (including the title and body of the file in this function)
 *
 * @returns {Promise<void>}
 *
 */
export const deleteFileInOneDrive = async (accountId: number, reaction_param: any): Promise<void> => {
  console.log(`deleteFileInOneDrive for accountId ${accountId}`);
  try {
    const token: any = await getMicrosoftToken(accountId);
    const title: string = reaction_param.title;
    const searchResponse = await axios.get(`https://graph.microsoft.com/v1.0/me/drive/root/search(q='${title}')`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    const items = searchResponse.data.value;
    const file = items.find((item: any) => item.name === title && item.file);
    if (file) {
      await axios.delete(`https://graph.microsoft.com/v1.0/me/drive/items/${file.id}`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      console.log(`File '${title}' deleted successfully.`);
    }
  } catch (error) {
      console.error('Error deleting file in OneDrive:', error);
  }
};

/**
 * Rename a file with the specified title in  OneDrive
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (including the title and body of the file in this function)
 *
 * @returns {Promise<void>}
 *
 */
export const renameItemInOneDrive = async (accountId: number, reaction_param: any): Promise<void> => {
  console.log(`renameItemInOneDrive for accountId ${accountId}`);
  try {
    const token: any = await getMicrosoftToken(accountId);
    const newName: string = reaction_param.new_name;
    const title: string = reaction_param.title;
    const itemId = await getItemIdByTitle(accountId, title);
    if (!itemId) throw(null);
    await axios.patch(
      `https://graph.microsoft.com/v1.0/me/drive/items/${itemId}`, { name: newName },
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );
  } catch (error) {
    console.error('Error renaming item in OneDrive:', error);
  }
};

/**
 * Copy a file with the specified title in  OneDrive
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (including the title and body of the file in this function)
 *
 * @returns {Promise<void>}
 *
 */
export const copyFileInOneDrive = async (accountId: number, reaction_param: any): Promise<void> => {
  console.log(`copyFileInOneDrive for accountId ${accountId}`);
  try {
    const token: any = await getMicrosoftToken(accountId);
    const destination: string = reaction_param.destination;
    const title: string = reaction_param.title;
    const itemId = await getItemIdByTitle(accountId, title);
    const destinationId = await getItemIdByTitle(accountId, destination)
    if (!itemId || !destinationId) throw(null);
    await axios.post(
      `https://graph.microsoft.com/v1.0/me/drive/items/${itemId}/copy`, { parentReference: { id: destinationId } },
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );
    console.log("Copy successful");
  } catch (error) {
    console.error('Error copying file in OneDrive:', error);
  }
};

/**
 * Update rights to a file with the specified title in  OneDrive
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (including the title and body of the file in this function)
 *
 * @returns {Promise<void>}
 *
 */
export const updateFilePermissionsInOneDrive = async (accountId: number, reaction_param: any): Promise<void> => {
  console.log(`updateFilePermissionsInOneDrive for accountId ${accountId}`);
  try {
    const token: any = await getMicrosoftToken(accountId);
    const title: string = reaction_param.title;
    const role: string = reaction_param.role;
    const itemId = await getItemIdByTitle(accountId, title);

    if (!itemId) throw(null);
    const permission = await getFilePermissionsByTitle(accountId, itemId)
    if (!permission) throw(null);
    await axios.patch(
      `https://graph.microsoft.com/v1.0/me/drive/items/${itemId}/permissions/${permission}`, { roles: [role] },
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );
  } catch (error) {
    console.error('Error updating file permissions in OneDrive:', error);
  }
};

/**
 * Restore a file with the specified title in  OneDrive
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (including the title and body of the file in this function)
 *
 * @returns {Promise<void>}
 *
 */
export const restoreItemFromRecycleBinByTitle = async (accountId: number, reaction_param: any): Promise<void> => {
  const title: string = reaction_param.title
  try {
    const itemId = await getItemIdByTitle(accountId, title);
    if (!itemId) throw(null);
    const token: any = await getMicrosoftToken(accountId);
    await axios.post(
      `https://graph.microsoft.com/v1.0/me/drive/items/${itemId}/restore`,
      {},
      {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      }
    );
    console.log("Restore successful");
  } catch (error) {
    console.error('Error restoring item from recycle bin in OneDrive:', error);
  }
};