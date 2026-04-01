// import { jwtDecode, JwtPayload } from "jwt-decode";
import axios from "axios";
import express, { Request, Response, NextFunction } from 'express';
import { Area, getAllArea, getAllAreaByAccount, deleteAreaById, updateAreaById, createArea } from './area.query';
import { checkAccountId, checkAreaId } from '../../middleware/notFound';
import { checkApiKey, checkAccessToken } from '../../middleware/auth';
import { getIntervelActionbyId } from '../actions/actions.query';
import { listAction } from '../../actionFunc/listAction';
import { listReaction } from '../../reactionFunc/listReaction';

import cron from 'node-cron';

const router = express.Router();

let listArea: { [key: number]: cron.ScheduledTask } = {};
let listAreaId: number = 1;

// Request DELETE area by ID
router.delete('/:id', checkApiKey, checkAccessToken, checkAreaId, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const areaId: number = parseInt(req.params.id, 10);

    await deleteAreaById(areaId);
    listArea[areaId].stop();
    res.send({ "msg": "Delete area done" });
  } catch (error) {
    console.error('Area delete by ID error:', error);
    res.status(500).send(error);
  }
});

// Request PUT area by ID
// router.put('/:id', checkApiKey, checkAccessToken, checkAreaId, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
//   try {
//     const areaId: number = parseInt(req.params.id, 10);
//     const action_id: number = req.body.action_id;
//     const reaction_id: number = req.body.reaction_id;

//     if (action_id === undefined || reaction_id === undefined) {
//       res.status(500).send("Bad parameter");
//       return;
//     }
//     await updateAreaById(areaId, action_id, reaction_id);
//     res.send({ "msg": "Update account done" });
//   } catch (error) {
//     console.error('Area PUT by ID error:', error);
//     res.status(500).send(error);
//   }
// });

// const getCurrentTime = async (): Promise<{}> => {
//   try {
//       const response = await axios.get(`https://timeapi.io/api/time/current/zone?timeZone=Europe%2FParis`);
//       return response.data;
//   } catch (error) {
//       throw new Error('Error fetching weather data');
//   }
// };

const getCronIntervalTimer = (cron_interval: string, action_id: number, action_param: any): string => {
  if (action_id <= 4) {
    // const time: any = await getCurrentTime();
    // InsertTimer(listAreaId + 1, time);
    if (action_id == 1) {
      cron_interval = `${action_param.min} ${cron_interval}`
    }
    if (action_id == 2) {
      cron_interval = `${action_param.min} ${action_param.hour} ${cron_interval}`
    }
    if (action_id == 3) {
      cron_interval = `${action_param.min} ${action_param.hour} ${action_param.day} ${cron_interval}`
    }
    if (action_id == 4) {
      cron_interval = `${action_param.min} ${action_param.hour} ${action_param.day} ${action_param.month} ${cron_interval}`
    }
  }
  return cron_interval;
}

const createCronArea = async (cron_interval: string, account_id: number, action_id: number, reaction_id: number, action_param: any, reaction_param: any): Promise<cron.ScheduledTask> => {
  cron_interval = getCronIntervalTimer(cron_interval, action_id, action_param)
  console.log(`create cron area interval ${cron_interval} for action ${action_id} and reaction ${reaction_id}`)
  return cron.schedule(cron_interval, async () => {
    console.log(`cron area for action ${action_id} and reaction ${reaction_id}`)
    const resultat = await listAction[action_id - 1](account_id, action_param);
    if (resultat == true) {
      listReaction[reaction_id - 1](account_id, reaction_param);
    }
  });
}

type Interval = {
  min: number;
  max: number;
}

const checkInterval = (paramName: string, value: any, rules: Interval, res: Response): boolean => {
  if (value) {
    if (value < rules.min) {
      res.status(400).send(`Bad parameter ${paramName}, should be >= ${rules.min}`);
      return false;
    }
    if (value > rules.max) {
      res.status(400).send(`Bad parameter ${paramName}, should be <= ${rules.max}`);
      return false;
    }
  }
  return true;
};

// Request POST create area for one account
router.post('/account/:id', checkApiKey, checkAccessToken, checkAccountId, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId: number = parseInt(req.params.id, 10);
    const action_id: number = req.body.action_id;
    const reaction_id: number = req.body.reaction_id;
    const action_param: any = req.body.action_param;
    const reaction_param: any = req.body.reaction_param;

    if (action_id === undefined || reaction_id === undefined || action_id > listAction.length || reaction_id > listReaction.length) {
      res.status(400).send("Bad parameter");
      return;
    }
    const paramIntervals: { [key: string]: Interval } = {
      "min": { min: 0, max: 59 },
      "hour": { min: 0, max: 23 },
      "day": { min: 1, max: 31 },
      "month": { min: 1, max: 12 },
      "temp_c": { min: -272, max: 272 },
      "wind_kph": { min: 0, max: 2000 },
      "nb_mail": { min: 0, max: 500 },
      "volume": { min: 0, max: 100 },
    };
    for (const [paramName, interval] of Object.entries(paramIntervals)) {
      if (checkInterval(paramName, action_param[paramName], interval, res) === false) {
        return;
      }
    }
    await createArea(accountId, action_id, reaction_id, action_param, reaction_param);
    res.send({ "msg": "Creation area done" });
    const cron_interval: string = await getIntervelActionbyId(action_id);
    const newArea: any = await createCronArea(cron_interval ,accountId, action_id, reaction_id, action_param, reaction_param);
    listArea[listAreaId] = newArea;
    listArea[listAreaId].start();
    listAreaId += 1;
  } catch (error) {
    console.error('Area POST create area for account error:', error);
    res.status(500).send(error);
  }
});

const renameActionParamName = async (areasInfo: Area[]): Promise<void> => {
  const changeParamNameTab = [
    { oldParamName: "wind_kph", newParamName: "wind speed in km per hour" },
    { oldParamName: "min", newParamName: "minute" },
    { oldParamName: "temp_c", newParamName: "temperature" },
    { oldParamName: "nb_mail", newParamName: "number of mail" },
    { oldParamName: "server_name", newParamName: "server's name" },
    { oldParamName: "channel_name", newParamName: "channel's name" },
    { oldParamName: "thread_name", newParamName: "thread's name" },
  ];
  areasInfo.forEach(area => {
    if (area.action_param) {
      changeParamNameTab.forEach(({ oldParamName, newParamName }) => {
        if (area.action_param[oldParamName]) {
          area.action_param[newParamName] = area.action_param[oldParamName];
          delete area.action_param[oldParamName];
        }
      });
    }
    if (area.reaction_param) {
      changeParamNameTab.forEach(({ oldParamName, newParamName }) => {
        if (area.reaction_param[oldParamName]) {
          area.reaction_param[newParamName] = area.reaction_param[oldParamName];
          delete area.reaction_param[oldParamName];
        }
      });
    }
  });
}

// Request GET all area by account
router.get('/account/:id', checkApiKey, checkAccessToken, checkAccountId, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const accountId: number = parseInt(req.params.id, 10);
    const areasInfo: Area[] = await getAllAreaByAccount(accountId);

    renameActionParamName(areasInfo);
    res.send(areasInfo);
  } catch (error) {
    console.error('Area GET by account error:', error);
    res.status(500).send(error);
  }
});

// Request GET all areas
router.get('/', checkApiKey, checkAccessToken, async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const areasInfo: Area[] = await getAllArea();

    renameActionParamName(areasInfo);
    res.send(areasInfo);
  } catch (error) {
    console.error('Area GET error:', error);
    res.status(500).send(error);
  }
});

/**
 * Function to restart all area at the start of the server
 */
export const restartArea = async (): Promise<void> => {
  try {
    const areasInfo: Area[] = await getAllArea();

    console.log('restart Area start');
    for (let i: number = 0; i < areasInfo.length; i += 1) {
      // console.log(areasInfo[i])
      let cron_interval: string = await getIntervelActionbyId(areasInfo[i].action_id);
      let newArea: any = await createCronArea(cron_interval ,areasInfo[i].account_id, areasInfo[i].action_id,
        areasInfo[i]. reaction_id, areasInfo[i].action_param, areasInfo[i].reaction_param);
      listArea[listAreaId] = newArea;
      listArea[listAreaId].start();
      listAreaId += 1;
    }
    console.log('restart Area done');
  } catch (error) {
    console.error('restartArea error:', error);
  }
}


export default router;
