import axios from 'axios';
import express, { Request, Response, NextFunction } from 'express';
import { checkApiKey, checkAccessToken } from '../../middleware/auth';
import { checkAccountId, checkService } from '../../middleware/notFound';
import { addServiceConnect, Connect, deconnectService } from './connect.query';
import { getAccessToken } from '../../tool_token';
import { servicesOauth2 } from '../account/loginOauth2';
import { stockAccess } from '../account/access.query';

import { Service, getAllService } from '../service/service.query';

const router = express.Router();

// Request POST  to connect Google
router.post('/:id/google', checkApiKey, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const accountId: number = parseInt(req.params.id, 10);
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
        await stockAccess(accountId, userData["email"], token, "", 7);
        res.send({"msg": "Google Connected"})
    } catch (error) {
      console.error('Account post login error:', error);
      res.status(500).send(error);
    }
});

// Request POST  to connect Service
router.post('/:id/:service', checkApiKey, checkService, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const accountId: number = parseInt(req.params.id, 10);
        const service: string = req.params.service;
        let code: string = req.body.code;
        if (code === "" || code === undefined) {
            res.status(500).json({ "msg": "Bad parameter" });
            return;
        }
        const token: any = await getAccessToken(code, servicesOauth2[service].clientId, servicesOauth2[service].clientSecret, servicesOauth2[service].urlToken, 'http://localhost:8081/connect');
        // const token: any = await getAccessToken(code, servicesOauth2[service].clientId, servicesOauth2[service].clientSecret, servicesOauth2[service].urlToken, 'http://localhost:3000/connect');
        const response = await axios.get(servicesOauth2[service].urlInfoUser, {
            headers: {
            Authorization: `Bearer ${token.access_token}`,
            },
        });
        let userData: any = response.data
        let email: string;
        if (service == "microsoft") {
            email = userData["mail"];
        } else {
            email = userData["email"];
        }
        if (token.refresh_token) {
            await stockAccess(accountId, email, token.access_token, token.refresh_token, servicesOauth2[service].serviceId);
            } else {
            await stockAccess(accountId, email, token.access_token, code, servicesOauth2[service].serviceId);
        }
            res.send({"msg": `${service} Connected`});
        } catch (error) {
            console.error('Account post login service error:', error);
            res.status(500).send(error);
        }
});

// Request DELETE  to connect Service
router.delete('/:id/:service', checkApiKey, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const accountId: number = parseInt(req.params.id, 10);
        const service: string = req.params.service;
        const servicesList: { [key: string]: number } = {
            "google": 7,
            "discord": 8,
            "spotify": 9,
            "microsoft": 10,
        };
        if (service in servicesList) {
            deconnectService(accountId, servicesList[service]);
            res.send({"msg": `${service} Deconnected`})
        } else {
            res.status(404).json({ "msg": 'Service Not Found' });
        }
    } catch (error) {
        console.error('Account post login service error:', error);
        res.status(500).send(error);
    }
});

// Request GET all services connect to an account
router.get('/:id', checkApiKey, checkAccessToken, checkAccountId, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const accountId: number = parseInt(req.params.id, 10);
        const servicesInfo: Service[] = await getAllService();
        let listAction: Connect[] = [];

        for (let i: number = 0; i < servicesInfo.length; i += 1) {
        let action: Connect = await addServiceConnect(servicesInfo[i], accountId);
        listAction.push(action);
        }
        res.send(listAction);
    } catch (error) {
        console.error('Connect GET error:', error);
        res.status(500).send(error);
    }
});

export default router;