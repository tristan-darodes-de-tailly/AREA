import axios from 'axios';
import dotenv from "dotenv";
import { Account, getAccountById } from '../routes/account/account.query';

dotenv.config();

/**
 * Function to send a notification whatapps to a user.
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (unused for this function)
 *
 * @returns {Promise<void>}
 */
export const receiveWhatsAppMsg = async (accountId: number, reaction_param: any): Promise<void> => {
  console.log(`actionSendWhatsAppMsg for accountId ${accountId}`);
  const accountInfo: Account = await getAccountById(accountId);
  try {
  const response = await axios.post(`https://graph.facebook.com/v20.0/${process.env.PHONE_NUMBER_ID}/messages`,
    {
      "messaging_product": "whatsapp",
      "to": `${accountInfo.tel}`,
      "type": "template",
      "template": { "name": "hello_world", "language": { "code": "en_US" } }
    },
    {
      headers: {
        'Content-Type': 'application/json',
        'Authorization' : `Bearer ${process.env.WHATS_APP_API_KEY}`,
      }
    });
    console.log(response);
  } catch (error: any) {
    console.error(error);
  }
}