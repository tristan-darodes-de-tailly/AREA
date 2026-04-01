import dotenv from "dotenv";
import nodemailer from 'nodemailer';
import { Account, getAccountById } from '../routes/account/account.query';
import axios from 'axios';
// import { getMessageActionbyId } from "../routes/actions/actions.query";

dotenv.config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER as string,
    pass: process.env.GMAIL_PASS as string
  }
});

/**
 * Function to send a notification email to a user.
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (including the subject and body of the mail in this function)
 *
 * @returns {Promise<void>}
 */
export const receiveEmail = async (accountId: number, reaction_param: any): Promise<void> => {
  console.log(`actionSendEmail for accountId ${accountId}`);
  const accountInfo: Account = await getAccountById(accountId);
  // const msg: string = await getMessageActionbyId(actionId);
  const subject: string = reaction_param.subject;
  const msg: string = reaction_param.body;

  console.log(`subject : ${subject}`);
  console.log(`msg : ${msg}`);
  var mailOptions = {
    from: 'epitecharea1234@gmail.com',
    to: accountInfo["email"],
    subject: `Notification Area: ${subject}`,
    text: msg
  };

  transporter.sendMail(mailOptions, (error: Error | null, info): void => {
    if (error) {
      console.log(error);
    } else {
      console.log('Email sent: ' + info.response);
    }
  });
}

/**
 * Function to send a joke by email to a user.
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (including the subject and body of the mail in this function)
 *
 * @returns {Promise<void>}
 */
export const receiveJokeEmail = async (accountId: number, reaction_param: any): Promise<void> => {
  console.log(`receiveJokeEmail for accountId ${accountId}`);
  const accountInfo: Account = await getAccountById(accountId);
  // const msg: string = await getMessageActionbyId(actionId);

  try {
    const response: any = await axios.get(`https://v2.jokeapi.dev/joke/Programming?type=twopart`, {
        headers: {
          'Content-Type': 'application/json',
        }
    });
    let joke: any = response.data;
    let msg: string = 'Joke: ' + joke["setup"] + '\nAnswer: ' + joke["delivery"];
    var mailOptions = {
      from: 'epitecharea1234@gmail.com',
      to: accountInfo["email"],
      subject: `Area Joke`,
      text: msg
    };

    transporter.sendMail(mailOptions, (error: Error | null, info): void => {
      if (error) {
        console.log(error);
      } else {
        console.log('Email sent: ' + info.response);
      }
    });
  } catch (error: any) {
    console.error(error);
  }
}

/**
 * Function to send a horoscope by email to a user.
 *
 * @param {number} accountId - The ID of the account
 * @param {any} reaction_param - Additional parameters for a reaction (including the subject and body of the mail in this function)
 *
 * @returns {Promise<void>}
 */
export const receiveHoroscopeEmail = async (accountId: number, reaction_param: any): Promise<void> => {
  console.log(`receiveJokeEmail for accountId ${accountId}`);
  const accountInfo: Account = await getAccountById(accountId);
  // const msg: string = await getMessageActionbyId(actionId);

  try {
    const response: any = await axios.get(`https://v2.jokeapi.dev/joke/Programming?type=twopart`, {
        headers: {
          'Content-Type': 'application/json',
        }
    });
    let joke: any = response.data;
    let msg: string = 'Joke: ' + joke["setup"] + '\nAnswer: ' + joke["delivery"];
    var mailOptions = {
      from: 'epitecharea1234@gmail.com',
      to: accountInfo["email"],
      subject: `Area Joke`,
      text: msg
    };

    transporter.sendMail(mailOptions, (error: Error | null, info): void => {
      if (error) {
        console.log(error);
      } else {
        console.log('Email sent: ' + info.response);
      }
    });
  } catch (error: any) {
    console.error(error);
  }
}