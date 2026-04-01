import axios from 'axios';
// import { jwtDecode, JwtPayload } from "jwt-decode";
import express, { Request, Response, NextFunction } from 'express';
import { Account, getAllAccount, getAccountById, updateAccountInfo, updateAccountPwd,
  deleteAccountById, isAccountExisting,
  createAccount, isUsernameExisting, updatePaswordByMail,
  getIdByMail, createAccountGoogleLogin, getAccountProfilById } from './account.query';
import { login, createTokenWhenOauth2 } from './accessToken.query';
import { stockAccess, deleteAccessByAccount, updateAccessToken, isAccessExisting, getIdByAccessMail, createAccountLoginOauth2 } from './access.query';
import { checkAccountId, checkService } from '../../middleware/notFound';
import { checkApiKey, checkAccessToken } from '../../middleware/auth';
import bcrypt from 'bcrypt';
import { getAccessToken } from '../../tool_token';
import { servicesOauth2 } from './loginOauth2';

const router = express.Router();

// Request POST account to create account login with Google OAuth2
router.post('/login/google', checkApiKey, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    let token: string = req.body.google_token;

    if (token === "" || token === undefined) {
      res.status(500).json({ "msg": "Bad parameter" });
      return;
    }
    // const decodedToken: JwtPayload = jwtDecode(token);
    const response: any = await axios(
      `https://www.googleapis.com/oauth2/v1/userinfo?alt=json&access_token=${token}`
    );
    let userData: any = response.data
    const alreadyAnAccount: boolean = await isAccessExisting(userData["email"], 7);
    let accountId: number = 0;
    // token = bcrypt.hashSync(token, 10);
    if (alreadyAnAccount) {
      accountId = await getIdByAccessMail(userData["email"], 7);
      await updateAccessToken(userData["email"], token, "", 7);
    } else {
      const alreadyExist: boolean = await isAccountExisting(userData["email"]);
      if (!alreadyExist) {
        await createAccountGoogleLogin(userData["email"], token, userData["name"], userData["given_name"], userData["family_name"], userData["picture"]);
      }
      accountId = await getIdByMail(userData["email"]);
      await stockAccess(accountId, userData["email"], token, "", 7);
    }
    console.log(`bef token ${userData["email"]} accountId ${accountId}`);
    createTokenWhenOauth2(res, accountId, userData["email"]);
  } catch (error) {
    console.error('Account post login error:', error);
    res.status(500).send(error);
  }
});

router.post('/login/:service', checkApiKey, checkService, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const service: string = req.params.service;
    let code: string = req.body.code;
    if (code === "" || code === undefined) {
      res.status(500).json({ "msg": "Bad parameter" });
      return;
    }
    const token: any = await getAccessToken(code, servicesOauth2[service].clientId, servicesOauth2[service].clientSecret, servicesOauth2[service].urlToken, 'http://localhost:8081/explore');
    // const token: any = await getAccessToken(code, servicesOauth2[service].clientId, servicesOauth2[service].clientSecret, servicesOauth2[service].urlToken, 'http://localhost:3000/explore');
    const response = await axios.get(servicesOauth2[service].urlInfoUser, {
      headers: {
        Authorization: `Bearer ${token.access_token}`,
      },
    });
    let userData: any = response.data
    console.log(userData)
    let email: string;
    if (service == "microsoft") {
      email = userData["mail"];
    } else {
      email = userData["email"];
    }
    const alreadyAnAccount: boolean = await isAccessExisting(email, servicesOauth2[service].serviceId);
    let accountId: number = 0;
    if (alreadyAnAccount) {
      accountId = await getIdByAccessMail(email, servicesOauth2[service].serviceId);
      if (token.refresh_token) {
        await updateAccessToken(email, token.access_token, token.refresh_token, servicesOauth2[service].serviceId);
      } else {
        await updateAccessToken(email, token.access_token, code, servicesOauth2[service].serviceId);
      }
    } else {
      const alreadyExist: boolean = await isAccountExisting(email);
      if (!alreadyExist) {
        await createAccountLoginOauth2(email, token.access_token, email);
      }
      accountId = await getIdByMail(email);
      if (token.refresh_token) {
        await stockAccess(accountId, email, token.access_token, token.refresh_token, servicesOauth2[service].serviceId);
      } else {
        await stockAccess(accountId, email, token.access_token, code, servicesOauth2[service].serviceId);
      }
    }
    console.log(`bef token ${email} accountId ${accountId}`);
    createTokenWhenOauth2(res, accountId, email);
  } catch (error) {
    console.error('Account post login service error:', error);
    res.status(500).send(error);
  }
});

// Request POST account for login
router.post('/login', checkApiKey, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const mail: string = req.body.email;
    const password: string = req.body.password;

    if (mail === "" || password === "") {
      res.status(500).json({ "msg": "Bad parameter" });
      return;
    }
    login(res, mail, password);
  } catch (error) {
    console.error('Account post login error:', error);
    res.status(500).send(error);
  }
});

// Request DELETE account by ID
router.delete('/:id', checkApiKey, checkAccessToken, checkAccountId, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId: number = parseInt(req.params.id, 10);

    await deleteAccessByAccount(accountId);
    await deleteAccountById(accountId);
    res.send({ "msg": "Delete account done" });
  } catch (error) {
    console.error('Account delete by ID error:', error);
    res.status(500).send(error);
  }
});

// Request PUT password of an account by ID
router.put('/:id/password', checkApiKey, checkAccessToken, checkAccountId, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId: number = parseInt(req.params.id, 10);
    let password: string = req.body.password;

    if (password === "") {
      res.status(500).send("Bad parameter");
      return;
    }
    password = bcrypt.hashSync(password, 10);
    await updateAccountPwd(accountId, password);
    res.send({ "msg": "Update password account done" });
  } catch (error) {
    console.error('Account PUT by ID error:', error);
    res.status(500).send(error);
  }
});

// Request PUT account by ID
router.put('/:id', checkApiKey, checkAccessToken, checkAccountId, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId: number = parseInt(req.params.id, 10);
    const email: string = req.body.email;
    const username: string = req.body.username;
    const tel: string = req.body.tel;
    const firstname: string = req.body.firstname;
    const lastname: string = req.body.lastname;

    if (email === "" || username === "" || firstname === "" || lastname === "") {
      res.status(500).send("Bad parameter");
      return;
    }
    await updateAccountInfo(accountId, email, username, firstname, lastname, tel);
    res.send({ "msg": "Update account done" });
  } catch (error) {
    console.error('Account PUT by ID error:', error);
    res.status(500).send(error);
  }
});

// Request GET account profile by ID
router.get('/:id/profile', checkApiKey, checkAccessToken, checkAccountId, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId: number = parseInt(req.params.id, 10);
    const accountInfo: any = await getAccountProfilById(accountId);

    res.send(accountInfo);
  } catch (error) {
    console.error('Account GET by ID error:', error);
    res.status(500).send(error);
  }
});

// Request GET account by ID
router.get('/:id', checkApiKey, checkAccessToken, checkAccountId, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId: number = parseInt(req.params.id, 10);
    const accountInfo: Account = await getAccountById(accountId);

    res.send(accountInfo);
  } catch (error) {
    console.error('Account GET by ID error:', error);
    res.status(500).send(error);
  }
});

// Request GET all accounts
router.get('/', checkApiKey, checkAccessToken, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountsInfo: Account[] = await getAllAccount();

    res.send(accountsInfo);
  } catch (error) {
    console.error('Account GET error:', error);
    res.status(500).send(error);
  }
});

// Request POST to create an account
router.post('/', checkApiKey, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const mail: string = req.body.email;
    const username: string = req.body.username;
    let password: string = req.body.password;
    const firstname: string = req.body.firstname;
    const lastname: string = req.body.lastname;

    if (mail === "" || password === "" || username === "" || firstname === "" || lastname === "") {
      res.status(500).send("Bad parameter");
      return;
    }
    const alreadyAnAccount: boolean = await isAccountExisting(mail);
    if (alreadyAnAccount) {
      res.status(409).send({ "msg": "Account already exists" });
      return;
    }
    const alreadyAnUsername: boolean = await isUsernameExisting(username);
    if (alreadyAnUsername) {
      res.status(409).send({ "msg": "Username already taken" });
      return;
    }
    password = bcrypt.hashSync(password, 10);
    await createAccount(mail, password, username, firstname, lastname);
    res.send({"msg": "Account creation done"});
  } catch (error) {
    res.status(500).send(error);
  }
});

export default router;
